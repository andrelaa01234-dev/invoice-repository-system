/* eslint-disable @typescript-eslint/no-unused-vars */
import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import { logger } from "@shared/utils/logger";

export const errorHandler = (err: any, req: Request, res: Response, _next: NextFunction) => {
  // Handle known (expected) errors
  if (err instanceof AppError) {
    return res.status(err.statusCode || 400).json({
      success: false,
      message: err.message,
    });
  }

  // Handle validation errors (like from Zod, Joi, etc.)
  if (err.name === "ValidationError" || err.errors) {
    return res.status(400).json({
      success: false,
      message: err.message || "Validation error",
      details: err.errors,
    });
  }

  // Unknown/unexpected errors
  logger.error("[Internal Error]", err);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
