import { z } from "zod";
import { AppError } from "../../../shared/errors/AppError";
import { VALIDATION } from "../../../shared/constants/ValidationConstants";
import { InvoiceDTO } from "../../../application/dto/InvoiceDTO";

export class InvoiceValidator {
  private static lineSchema = z.object({
    id: z.string().uuid().optional(),
    description: z.string({ required_error: "line.description required" }).min(1),
    quantity: z
      .number({ required_error: "line.quantity required" })
      .min(VALIDATION.INVOICE_MIN_QUANTITY, {
        message: `quantity must be >= ${VALIDATION.INVOICE_MIN_QUANTITY}`,
      }),
    unitPrice: z
      .number({ required_error: "line.unitPrice required" })
      .min(0, { message: "unitPrice must be >= 0" }),
    tax: z
      .number({ required_error: "line.tax required" })
      .min(0, { message: "tax must be >= 0" })
      .max(100, { message: "tax must be <= 100" })
      .default(0),
    total: z.number().optional(),
  });

  private static schema = z.object({
    id: z.string().uuid().optional(),
    customerName: z.string({ required_error: "customerName required" }).min(1),
    customerEmail: z.string().email().optional(),
    issueDate: z.string({ required_error: "issueDate required" }).min(1),
    dueDate: z.string({ required_error: "dueDate required" }).min(1),
    currency: z.string().optional(),
    lines: z
      .array(this.lineSchema, { required_error: "lines required" })
      .min(1, { message: "at least one line required" }),
  });

  static validate(dto: InvoiceDTO) {
    const result = this.schema.safeParse(dto);
    if (!result.success) {
      const errors = result.error.errors.map((e) => e.message);
      throw new AppError("Invalid invoice payload", 400, errors);
    }
    return result.data; // validated and parsed data
  }
}
