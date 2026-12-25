import { User } from "./user.model.js";
import { WorkspaceMember } from "./workspace-member.model.js";
import { Workspace } from "./workspace.model.js";

User.hasMany(WorkspaceMember, { as: "memberships", foreignKey: "userId", onDelete: "CASCADE" });
WorkspaceMember.belongsTo(User, { as: "user", foreignKey: "userId", onDelete: "CASCADE" });

Workspace.hasMany(WorkspaceMember, { as: "memberships", foreignKey: "workspaceId", onDelete: "CASCADE" });
WorkspaceMember.belongsTo(Workspace, { as: "workspace", foreignKey: "workspaceId", onDelete: "CASCADE" });

User.belongsToMany(Workspace, {
  as: "workspaces",
  through: { model: WorkspaceMember, unique: false },
  foreignKey: "userId",
  otherKey: "workspaceId",
});

Workspace.belongsToMany(User, {
  as: "users",
  through: { model: WorkspaceMember, unique: false },
  foreignKey: "workspaceId",
  otherKey: "userId",
});

export { User, Workspace, WorkspaceMember };
export type { WorkspaceMemberRole } from "./workspace-member.model.js";
