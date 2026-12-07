import app from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/database.js";
import { logger } from "./utils/logger.js";

const start = async () => {
  try {
    await prisma.$connect();
    const server = app.listen(env.port, () => {
      logger.info(`DispatchFlow API listening on http://localhost:${env.port}`);
    });

    const shutdown = async (signal) => {
      logger.warn(`${signal} received, shutting down`);
      server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    logger.error("Failed to start server", error);
    process.exit(1);
  }
};

start();
