import { sequelize } from "@pixelops/database";
import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/health", (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "pixelops-api",
  });
});

healthRouter.get("/ready", async (_request, response) => {
  try {
    await sequelize.query("SELECT 1");
  } catch {
    response.status(503).json({
      status: "unavailable",
      service: "pixelops-api",
    });
    return;
  }

  response.status(200).json({
    status: "ready",
    service: "pixelops-api",
  });
});
