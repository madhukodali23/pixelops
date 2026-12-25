exports.up = async ({ context: sequelize }) => {
  await sequelize.transaction(async (transaction) => {
    await sequelize.query(`
      CREATE TABLE workspace_members (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users (id) ON UPDATE CASCADE ON DELETE CASCADE,
        workspace_id UUID NOT NULL REFERENCES workspaces (id) ON UPDATE CASCADE ON DELETE CASCADE,
        role VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT workspace_members_role_check CHECK (role IN ('owner', 'admin', 'member')),
        CONSTRAINT workspace_members_user_workspace_key UNIQUE (user_id, workspace_id)
      )
    `, { transaction });

    await sequelize.query(
      "CREATE INDEX workspace_members_workspace_id_idx ON workspace_members (workspace_id)",
      { transaction },
    );
  });
};

exports.down = async ({ context: sequelize }) => {
  await sequelize.query("DROP TABLE workspace_members");
};
