import { PaymentRepository } from "@application/ports/PaymentRepository";
import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { AppError } from "@shared/errors/AppError";

export class GetPaymentsUseCase {
  constructor(
    private paymentRepo: PaymentRepository,
    private invoiceRepo: InvoiceRepository,
  ) {}

  async execute() {
    // 1Fetch all invoices
    const invoices = await this.invoiceRepo.listAll();
    if (!invoices.length) {
      throw new AppError("No invoices found", 404);
    }

    // For each invoice, fetch its payments
    const results = await Promise.all(
      invoices.map(async (invoice) => {
        const payments = await this.paymentRepo.listForInvoice(invoice.id);

        const totalPaid = payments.reduce((sum, p) => sum + Number(p.amount), 0);

        const totalAmount = invoice.totalAmount?.toNumber?.()
          ? invoice.totalAmount.toNumber()
          : Number(invoice.totalAmount);

        const remainingBalance = Number((totalAmount - totalPaid).toFixed(2));

        return {
          id: invoice.id,
          invoiceNumber: invoice.invoiceNumber,
          customerEmail: invoice.customerEmail,
          currency: invoice.currency || "INR",
          totalAmount,
          totalPaid,
          remainingBalance,
          payments: payments.map((p) => ({
            id: p.id,
            amount: Number(p.amount),
            method: p.method,
            reference: p.reference,
            status: p.status,
            paidAt: p.paidAt,
            currency: p.currency || invoice.currency,
          })),
        };
      }),
    );

    // Return full list
    return results;
  }
}
