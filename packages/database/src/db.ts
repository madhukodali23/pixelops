import { Sequelize } from "sequelize";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl || !URL.canParse(databaseUrl)) {
  throw new Error("Set DATABASE_URL to a valid PostgreSQL connection string.");
}

const url = new URL(databaseUrl);
if (
  !["postgres:", "postgresql:"].includes(url.protocol) ||
  !url.hostname ||
  !url.username ||
  !url.password ||
  url.pathname.length <= 1
) {
  throw new Error("DATABASE_URL must identify a PostgreSQL host, database, and login.");
}

export const sequelize = new Sequelize({
  dialect: "postgres",
  host: url.hostname,
  port: url.port ? Number(url.port) : 5432,
  database: decodeURIComponent(url.pathname.slice(1)),
  username: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  logging: false,
  dialectOptions: {
    ssl: { rejectUnauthorized: true },
    connectionTimeoutMillis: 5_000,
    query_timeout: 5_000,
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 10_000,
    idle: 10_000,
  },
});

export async function connectDatabase(): Promise<void> {
  await sequelize.authenticate();
}

export async function closeDatabase(): Promise<void> {
  await sequelize.close();
}
