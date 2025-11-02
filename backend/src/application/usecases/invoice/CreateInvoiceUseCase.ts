import { v4 as uuidv4 } from "uuid";
import { InvoiceValidator } from "@domain/invoice/validators/InvoiceValidator";
import { InvoiceDTO } from "@application/dto/InvoiceDTO";
import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { InvoiceUseCaseValidator } from "@application/validators/InvoiceUseCaseValidator";
import { InvoiceService } from "@domain/invoice/services/InvoiceService";
import { genInvoiceNumber } from "@domain/invoice/value-objects/InvoiceNumber";
import { AppError } from "@shared/errors/AppError";
import { logger } from "@shared/utils/logger";

export class CreateInvoiceUseCase {
  constructor(private invoiceRepo: InvoiceRepository) {}

  async execute(dto: InvoiceDTO) {
    try {
      // 1️ Validate DTO structure and data integrity
      InvoiceValidator.validate(dto);

      const id = dto.id || uuidv4();
      const invoiceNumber = dto.invoiceNumber || genInvoiceNumber("INV");

      // 2️ Instantiate validator (repository-aware)
      const validator = new InvoiceUseCaseValidator(this.invoiceRepo);
      await validator.validateCreate({
        invoiceNumber,
        lines: dto.lines,
      });

      // 3️ Compute derived fields (totals, balance)
      const { lines, totalAmount, balance } = InvoiceService.computeInvoice(dto);

      // 4️ Prepare entity for persistence
      const toCreate = {
        ...dto,
        id,
        invoiceNumber,
        lines,
        totalAmount,
        balance: Number(balance.toFixed(2)),
        currency: dto.currency || "INR",
      };

      // 5️ Persist
      const created = await this.invoiceRepo.create(toCreate);
      return created;
    } catch (error: any) {
      if (error instanceof AppError) throw error;

      logger.error("Unexpected error in CreateInvoiceUseCase:", error);
      throw new AppError("An unexpected error occurred while creating the invoice.", 500);
    }
  }
}
