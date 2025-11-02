import { PaymentDTO } from "@application/dto/PaymentDTO";
import { AppError } from "@shared/errors/AppError";

export class PaymentValidator {
  static validate(dto: PaymentDTO) {
    const errors: string[] = [];
    if (!dto.amount || typeof dto.amount !== "number" || dto.amount <= 0)
      errors.push("amount must be > 0");
    if (!dto.method) errors.push("method required");
    if (errors.length) throw new AppError("Invalid payment payload", 400, errors);
  }
}
