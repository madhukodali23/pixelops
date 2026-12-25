import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
} from "sequelize";
import { sequelize } from "../db.js";
import type { User } from "./user.model.js";
import type { Workspace } from "./workspace.model.js";

const workspaceMemberRoles = ["owner", "admin", "member"] as const;
export type WorkspaceMemberRole = (typeof workspaceMemberRoles)[number];

export class WorkspaceMember extends Model<
  InferAttributes<WorkspaceMember>, InferCreationAttributes<WorkspaceMember>
> {
  declare id: CreationOptional<string>;
  declare userId: string;
  declare workspaceId: string;
  declare role: WorkspaceMemberRole;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare user?: NonAttribute<User>;
  declare workspace?: NonAttribute<Workspace>;
}

WorkspaceMember.init({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true, allowNull: false },
  userId: { type: DataTypes.UUID, allowNull: false },
  workspaceId: { type: DataTypes.UUID, allowNull: false },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isIn: [[...workspaceMemberRoles]] },
  },
  createdAt: { type: DataTypes.DATE, allowNull: false },
  updatedAt: { type: DataTypes.DATE, allowNull: false },
}, {
  sequelize,
  tableName: "workspace_members",
  underscored: true,
  indexes: [
    { name: "workspace_members_user_workspace_key", unique: true, fields: ["user_id", "workspace_id"] },
    { name: "workspace_members_workspace_id_idx", fields: ["workspace_id"] },
  ],
});
