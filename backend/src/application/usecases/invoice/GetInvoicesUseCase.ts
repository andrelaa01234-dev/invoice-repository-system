import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { PaymentRepository } from "@application/ports/PaymentRepository";
import { InvoiceFetchAggregate } from "@domain/invoice/aggregates/InvoiceFetchAggregate";
import { AppError } from "@shared/errors/AppError";

export class GetInvoicesUseCase {
  constructor(
    private invoiceRepo: InvoiceRepository,
    private paymentRepo: PaymentRepository,
  ) {}

  async execute(userId?: string) {
    try {
      const invoices = userId
        ? await this.invoiceRepo.listAllByUser(userId)
        : await this.invoiceRepo.listAll();

      const results = await Promise.all(
        invoices.map(async (invoice) => {
          const payments = await this.paymentRepo.listForInvoice(invoice.id);
          const aggregate = new InvoiceFetchAggregate(invoice).withPayments(payments);
          return aggregate.toDTO();
        }),
      );

      return results;
    } catch (err: any) {
      throw new AppError(err.message || "Failed to get invoices", 500);
    }
  }
}
