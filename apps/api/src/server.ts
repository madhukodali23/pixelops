import "./env.js";
import { once } from "node:events";
import { createServer } from "node:http";
import { closeDatabase, connectDatabase } from "@pixelops/database";
import { app } from "./app.js";

const server = createServer(app);
let shuttingDown = false;

const startup = start();

process.on("SIGINT", () => void shutdown());
process.on("SIGTERM", () => void shutdown());

void startup.catch((error: unknown) => {
  const errorName = error instanceof Error ? error.name : "Unknown error";
  console.error(`Failed to start PixelOps API (${errorName}).`);
  process.exitCode = 1;
  void shutdown();
});

async function start(): Promise<void> {
  const port = Number(process.env.PORT || "4000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  await connectDatabase();
  if (shuttingDown) return;

  server.listen(port);
  await once(server, "listening");
  console.log(`PixelOps API listening on port ${port}`);
}

async function shutdown(): Promise<void> {
  if (shuttingDown) return;
  shuttingDown = true;

  try {
    await startup.catch(() => {});
    if (server.listening) {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  } catch (error) {
    console.error("Failed to close the HTTP server", error);
    process.exitCode = 1;
  } finally {
    try {
      await closeDatabase();
    } catch {
      console.error("Failed to close the database connection pool.");
      process.exitCode = 1;
    }
  }
}
