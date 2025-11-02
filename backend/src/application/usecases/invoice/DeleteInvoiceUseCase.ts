import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { InvoiceUseCaseValidator } from "@application/validators/InvoiceUseCaseValidator";

export class DeleteInvoiceByNumberUseCase {
  constructor(private invoiceRepo: InvoiceRepository) {}

  async execute(number: string): Promise<{ success: boolean; message: string }> {
    // Validate deletion constraints (aggregates/payments)
    const invoice = await this.invoiceRepo.findByNumber(number);

    // Optional domain-level validation if needed
    await InvoiceUseCaseValidator.validateDelete(invoice.id);

    // Proceed with deletion
    return await this.invoiceRepo.deleteByNumber(number);
  }
}
