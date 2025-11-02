import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { AppError } from "@shared/errors/AppError";

export class InvoiceUseCaseValidator {
  private repo: InvoiceRepository;

  constructor(repo: InvoiceRepository) {
    this.repo = repo;
  }

  async validateCreate(invoice: any) {
    const existing = await this.repo.findByNumber(invoice.invoiceNumber);
    if (existing) {
      throw new AppError("Duplicate invoice number not allowed", 400);
    }

    if (!invoice.lines || invoice.lines.length === 0) {
      throw new AppError("Invoice must include at least one line item", 400);
    }
  }

  async validateDelete(invoiceId: string) {
    const existing = await this.repo.findById(invoiceId);
    if (!existing) {
      throw new AppError("Invoice not found", 404);
    }

    if (existing.payments && existing.payments.length > 0) {
      throw new AppError("Cannot delete invoice with applied payments", 400);
    }
  }

  async validateDeleteByNumber(invoiceNumber: string) {
    const existing = await this.repo.findByNumber(invoiceNumber);
    if (!existing) {
      throw new AppError("Invoice not found", 404);
    }

    if (existing.payments && existing.payments.length > 0) {
      throw new AppError("Cannot delete invoice with applied payments", 400);
    }
  }
}
