exports.up = async ({ context: sequelize }) => {
  await sequelize.query(`
    CREATE TABLE workspaces (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT workspaces_slug_key UNIQUE (slug)
    )
  `);
};

exports.down = async ({ context: sequelize }) => {
  await sequelize.query("DROP TABLE workspaces");
};
