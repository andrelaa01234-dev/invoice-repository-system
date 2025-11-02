import { v4 as uuidv4 } from "uuid";
import { PaymentUseCaseValidator } from "@application/validators/PaymentUseCaseValidator";
import { PaymentDTO } from "@application/dto/PaymentDTO";
import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { PaymentRepository } from "@application/ports/PaymentRepository";
import { PaymentAggregate } from "@domain/payment/aggregates/PaymentAggregate";

export class CreatePaymentUseCase {
  private validator: PaymentUseCaseValidator;

  constructor(
    private paymentRepo: PaymentRepository,
    private invoiceRepo: InvoiceRepository,
  ) {
    this.validator = new PaymentUseCaseValidator(paymentRepo, invoiceRepo);
  }

  async execute(dto: PaymentDTO) {
    // Validate payment and related invoice
    await this.validator.validateCreate(dto);

    const id = dto.id || uuidv4();
    const paidAt = dto.paidAt ? new Date(dto.paidAt) : new Date();

    // 2Create the payment
    const created = await this.paymentRepo.create({
      ...dto,
      id,
      paidAt,
    } as any);

    // Fetch current invoice and all payments for it
    const invoice = await this.invoiceRepo.findById(dto.invoiceId!);
    const payments = await this.paymentRepo.listForInvoice(dto.invoiceId!);

    // Use aggregate to compute updated balance & status
    const { remaining, newStatus } = PaymentAggregate.applyPayment(invoice, payments);

    // Update the invoice with new totals
    await this.invoiceRepo.update(invoice.id, {
      status: newStatus,
      balance: remaining,
    } as any);

    return created;
  }
}
