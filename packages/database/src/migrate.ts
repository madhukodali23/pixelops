import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { fileURLToPath } from "node:url";
import { SequelizeStorage, Umzug } from "umzug";

const action = process.argv[2];

async function run(): Promise<void> {
  if (action !== "up" && action !== "down" && action !== "status") {
    console.error("Specify a migration action (up, down, or status).");
    process.exitCode = 1;
    return;
  }

  for (const name of [".env", ".env.local"]) {
    const path = fileURLToPath(new URL(`../../../${name}`, import.meta.url));
    if (existsSync(path)) loadEnvFile(path);
  }

  const migrationUrl = process.env.MIGRATION_DATABASE_URL;
  if (!migrationUrl) {
    console.error("Set MIGRATION_DATABASE_URL to a dedicated development or test database.");
    process.exitCode = 1;
    return;
  }

  process.env.DATABASE_URL = migrationUrl;
  const { closeDatabase, sequelize } = await import("./db.js");

  try {
    const migrator = new Umzug({
      migrations: {
        glob: ["*.cjs", { cwd: fileURLToPath(new URL("../migrations/", import.meta.url)) }],
      },
      context: sequelize,
      storage: new SequelizeStorage({ sequelize, tableName: "schema_migrations" }),
      logger: console,
    });

    if (action === "status") {
      for (const migration of await migrator.executed()) console.log(`Applied  ${migration.name}`);
      for (const migration of await migrator.pending()) console.log(`Pending  ${migration.name}`);
    } else {
      const migrations = action === "up" ? await migrator.up() : await migrator.down();
      if (migrations.length === 0) console.log("No migrations to run.");
    }
  } finally {
    await closeDatabase();
  }
}

void run().catch((error: unknown) => {
  const errorName = error instanceof Error ? error.name : "Unknown error";
  console.error(`Migration command failed (${errorName}).`);
  process.exitCode = 1;
});
