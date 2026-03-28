import { Express } from "express";
import apiRouter from "../api";

/**
 * Register all API routes for external AI agent integration
 * This function should be called in the main server initialization
 */
export function registerApiRoutes(app: Express) {
  // Mount the API router at /api
  app.use("/api", apiRouter);

  console.log("[API] Routes registered successfully");
  console.log("[API] Available endpoints:");
  console.log("  POST   /api/v1/audits");
  console.log("  GET    /api/v1/audits/:auditId");
  console.log("  POST   /api/v1/keywords");
  console.log("  GET    /api/v1/keywords");
  console.log("  POST   /api/v1/tasks");
  console.log("  GET    /api/v1/tasks");
  console.log("  PUT    /api/v1/tasks/:taskId");
  console.log("  POST   /api/v1/suggestions");
  console.log("  GET    /api/v1/metrics");
  console.log("  GET    /api/v1/health");
}
