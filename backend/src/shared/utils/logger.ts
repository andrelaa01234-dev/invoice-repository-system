import winston from "winston";
import fs from "fs";
import path from "path";
import { ENV } from "../../config/env";

const logDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const { combine, timestamp, printf, colorize, errors, json } = winston.format;

const consoleFormat = printf(
  ({ level, message, timestamp, stack }) => `${timestamp} [${level}]: ${stack || message}`,
);

export const logger = winston.createLogger({
  level: ENV.LOG_LEVEL,
  format: combine(timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), errors({ stack: true }), json()),
  defaultMeta: { service: "invoice-payment-backend" },
  transports: [],
});

logger.add(
  new winston.transports.Console({
    format: combine(colorize(), timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), consoleFormat),
  }),
);

if (ENV.NODE_ENV === "production") {
  logger.add(
    new winston.transports.File({ filename: path.join(logDir, "error.log"), level: "error" }),
  );
  logger.add(new winston.transports.File({ filename: path.join(logDir, "combined.log") }));
}
