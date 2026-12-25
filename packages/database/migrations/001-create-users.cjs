exports.up = async ({ context: sequelize }) => {
  await sequelize.query(`
    CREATE TABLE users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT users_email_key UNIQUE (email)
    )
  `);
};

exports.down = async ({ context: sequelize }) => {
  await sequelize.query("DROP TABLE users");
};
