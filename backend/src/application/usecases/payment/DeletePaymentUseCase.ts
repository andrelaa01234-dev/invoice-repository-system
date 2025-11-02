import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { PaymentRepository } from "@application/ports/PaymentRepository";
import { AppError } from "@shared/errors/AppError";
import { PaymentAggregate } from "@domain/payment/aggregates/PaymentAggregate";

export class DeletePaymentUseCase {
  constructor(
    private paymentRepo: PaymentRepository,
    private invoiceRepo: InvoiceRepository,
  ) {}

  async execute(id: string) {
    // Validate payment existence
    const existing = await this.paymentRepo.findById(id);
    if (!existing) throw new AppError("Payment not found", 404);

    // Delete payment
    await this.paymentRepo.deleteById(id);

    // If linked to an invoice, recalculate totals
    if (existing.invoiceId) {
      const invoice = await this.invoiceRepo.findById(existing.invoiceId);
      if (!invoice) throw new AppError("Invoice not found", 404);

      const remainingPayments = await this.paymentRepo.listForInvoice(invoice.id);

      // Use aggregate for recalculation
      const { remaining, newStatus } = PaymentAggregate.recalculateAfterDeletion(
        invoice,
        remainingPayments,
      );

      // Update invoice with the new totals
      await this.invoiceRepo.update(invoice.id, {
        balance: remaining,
        status: newStatus,
      } as any);
    }

    return { message: "Payment deleted successfully" };
  }
}
