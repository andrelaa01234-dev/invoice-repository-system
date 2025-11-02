import { INVOICE_STATUS } from "@shared/constants/InvoiceConstants";
import { PaymentUseCaseValidator } from "@application/validators/PaymentUseCaseValidator";
import { PaymentDTO } from "@application/dto/PaymentDTO";
import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { PaymentRepository } from "@application/ports/PaymentRepository";
import { AppError } from "@shared/errors/AppError";

export class UpdatePaymentUseCase {
  private validator: PaymentUseCaseValidator;

  constructor(
    private paymentRepo: PaymentRepository,
    private invoiceRepo: InvoiceRepository,
  ) {
    this.validator = new PaymentUseCaseValidator(paymentRepo, invoiceRepo);
  }

  async execute(id: string, patch: Partial<PaymentDTO>) {
    // Check if payment exists
    const existing = await this.paymentRepo.findById(id);
    if (!existing) throw new AppError("Payment not found", 404);

    const invoice = await this.invoiceRepo.findById(existing.invoiceId);
    if (!invoice) throw new AppError("Invoice not found", 404);

    // Merge old + new data
    const updatedData = { ...existing, ...patch };

    // Validate updated payment details
    await this.validator.validateCreate(updatedData as PaymentDTO);

    // Perform update
    const updatedPayment = await this.paymentRepo.update(id, patch);

    // Recalculate invoice balance and status
    if (updatedPayment.invoiceId) {
      const payments = await this.paymentRepo.listForInvoice(updatedPayment.invoiceId);
      const totalPaid = payments.reduce((sum, p) => sum + Number(p.amount), 0);
      const totalAmount = invoice.totalAmount?.toNumber?.() ?? Number(invoice.totalAmount);
      const remaining = Number((totalAmount - totalPaid).toFixed(2));

      const newStatus =
        remaining <= 0
          ? INVOICE_STATUS.PAID
          : totalPaid > 0
            ? INVOICE_STATUS.PARTIALLY_PAID
            : INVOICE_STATUS.ISSUED;

      await this.invoiceRepo.update(invoice.id, {
        status: newStatus,
        balance: remaining,
      } as any);
    }

    return updatedPayment;
  }
}
