import { PrismaClient } from "@prisma/client";
import { logger } from "../shared/utils/logger";
import { ENV } from "./env";

// Create a single Prisma instance for the app
const prisma = new PrismaClient({
  log: ENV.NODE_ENV === "development" ? ["query", "info", "warn", "error"] : ["error"],
});

// Graceful shutdown handler
const connectDatabase = async (): Promise<void> => {
  try {
    await prisma.$connect();
    logger.info("✅ Database connected successfully");
  } catch (error) {
    logger.error("❌ Failed to connect to the database", error);
    process.exit(1);
  }
};

const disconnectDatabase = async (): Promise<void> => {
  try {
    await prisma.$disconnect();
    logger.info("🛑 Database disconnected");
  } catch (error) {
    logger.error("Error during database disconnection", error);
  }
};

export { prisma, connectDatabase, disconnectDatabase };
