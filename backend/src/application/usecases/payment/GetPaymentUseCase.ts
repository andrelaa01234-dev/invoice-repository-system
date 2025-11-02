import { PaymentRepository } from "@application/ports/PaymentRepository";
import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { AppError } from "@shared/errors/AppError";

export class GetPaymentUseCase {
  constructor(
    private paymentRepo: PaymentRepository,
    private invoiceRepo: InvoiceRepository,
  ) {}

  async execute(invoiceId: string) {
    // Validate invoice existence
    const invoice = await this.invoiceRepo.findById(invoiceId);
    if (!invoice) throw new AppError("Invoice not found", 404);

    // Fetch all payments for the invoice
    const payments = await this.paymentRepo.listForInvoice(invoiceId);
    if (!payments.length) {
      return {
        invoiceId,
        invoiceNumber: invoice.invoiceNumber,
        totalPaid: 0,
        remainingBalance: invoice.balance,
        payments: [],
      };
    }

    // Compute totals
    const totalPaid = payments.reduce((sum, p) => sum + Number(p.amount), 0);

    // Convert Prisma Decimal to number if needed
    const totalAmount = invoice.totalAmount?.toNumber?.()
      ? invoice.totalAmount.toNumber()
      : Number(invoice.totalAmount);

    const remainingBalance = Number((totalAmount - totalPaid).toFixed(2));

    // Prepare response
    return {
      invoiceId: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      totalAmount,
      totalPaid,
      remainingBalance,
      currency: invoice.currency,
      payments: payments.map((p) => ({
        id: p.id,
        amount: Number(p.amount),
        currency: p.currency,
        method: p.method,
        reference: p.reference,
        paidAt: p.paidAt,
        status: p.status,
      })),
    };
  }
}
