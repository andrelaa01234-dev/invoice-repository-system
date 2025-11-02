import { z } from "zod";

export const paymentSchema = z.object({
  body: z.object({
    invoiceId: z.string().uuid("Invalid invoice ID"),
    amount: z.number().positive("Payment amount must be positive"),
    method: z.enum(["CASH", "CARD", "BANK_TRANSFER"]),
  }),
});
