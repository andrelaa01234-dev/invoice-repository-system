import { z } from "zod";

export const invoiceSchema = z.object({
  body: z.object({
    dueDate: z.string(),
    customerName: z.string().min(1, "Customer name is required"),
    customerEmail: z.string().email("Invalid email"),
  }),
});
