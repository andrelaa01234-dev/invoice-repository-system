import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";
import { logger } from "@shared/utils/logger";

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Invoice & Payment API",
      version: "1.0.0",
      description: "API documentation for the invoice and payment reconciliation system.",
    },
    servers: [
      {
        url: "http://localhost:8000/api",
        description: "Local server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        Invoice: {
          type: "object",
          required: ["customerName", "dueDate", "status"],
          properties: {
            id: { type: "string", example: "123" },
            customerName: { type: "string", example: "John Doe" },
            dueDate: { type: "string", example: "2025-11-30" },
            status: {
              type: "string",
              enum: ["ISSUED", "PARTIALLY-PAID", "PAID"],
              example: "ISSUED",
            },
          },
        },
        Payment: {
          type: "object",
          required: ["invoiceId", "amount", "currency", "paymentDate", "method"],
          properties: {
            id: { type: "string", example: "pmt_001" },
            invoiceId: {
              type: "string",
              description: "The ID of the invoice this payment belongs to",
              example: "3fbc433e-4663-4e76-bdd8-8a0a007f70eb",
            },
            amount: {
              type: "number",
              description: "Payment amount in the same currency as invoice",
              example: 500.0,
            },
            currency: {
              type: "string",
              description: "Currency code (must match invoice currency)",
              example: "USD",
            },
            paymentDate: {
              type: "string",
              format: "date",
              example: "2025-11-01",
            },
            method: {
              type: "string",
              enum: ["CASH", "CARD", "BANK_TRANSFER", "UPI"],
              example: "CARD",
            },
            referenceNumber: {
              type: "string",
              description: "Transaction reference or UPI ID",
              example: "TXN20251101ABC",
            },
            notes: {
              type: "string",
              example: "Partial payment for November invoice",
            },
          },
        },
      },
    },
  },
  apis: ["./src/interfaces/http/routes/*.ts"],
};

export const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Express) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  logger.info("✅ Swagger docs available at http://localhost:8000/api-docs");
};
