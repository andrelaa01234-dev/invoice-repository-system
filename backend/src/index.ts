import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { ENV } from "./config/env";
import { logger } from "./shared/utils/logger";
import rateLimiter from "./shared/middleware/rateLimiter";
import { ROUTES } from "./shared/constants/RoutePaths";
import { APP_CONSTANTS } from "./shared/constants/AppConstants";
import { connectDatabase, disconnectDatabase } from "./config/database";

import authRoutes from "./interfaces/http/routes/authRoutes";
import invoiceRoutes from "./interfaces/http/routes/invoiceRoutes";
import paymentRoutes from "./interfaces/http/routes/paymentRoutes";
import { setupSwagger } from "@config/swagger";
import { errorHandler } from "@shared/middleware/errorHandler";

// -----------------------------
// Constants
// -----------------------------
const { PORT, NODE_ENV } = ENV;
const { APP_NAME, VERSION } = APP_CONSTANTS;

// -----------------------------
// Express App Setup
// -----------------------------
const app = express();
setupSwagger(app);

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimiter);
app.use(morgan("dev"));

// -----------------------------
// Routes
// -----------------------------

app.use(ROUTES.AUTH.BASE, authRoutes);
app.use(ROUTES.INVOICE.BASE, invoiceRoutes);
app.use(ROUTES.PAYMENT.BASE, paymentRoutes);

app.get(`${ROUTES.BASE}/health`, (_req, res) => {
  res.status(200).json({
    app: APP_NAME,
    version: VERSION,
    status: "ok",
    environment: NODE_ENV,
  });
});

// -----------------------------
// Error Handling
// -----------------------------
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use(errorHandler);

// -----------------------------
// Start Server (after DB connection)
// -----------------------------
const startServer = async () => {
  await connectDatabase();

  app.listen(PORT, () => {
    logger.info(`${APP_NAME} v${VERSION} running on http://localhost:${PORT}`);
    logger.info(`Environment: ${NODE_ENV}`);
  });

  // Graceful shutdown
  process.on("SIGINT", async () => {
    logger.info("Gracefully shutting down...");
    await disconnectDatabase();
    process.exit(0);
  });
};

startServer();
