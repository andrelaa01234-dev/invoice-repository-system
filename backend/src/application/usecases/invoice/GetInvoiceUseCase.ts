import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { InvoiceStatusAggregate } from "@domain/invoice/aggregates/InvoiceStatusAggregate";
import { AppError } from "@shared/errors/AppError";

export class GetInvoiceUseCase {
  constructor(private invoiceRepo: InvoiceRepository) {}

  async execute(invoiceId: string) {
    const invoice = await this.invoiceRepo.findById(invoiceId);
    if (!invoice) throw new AppError("Invoice not found", 404);

    const aggregate = new InvoiceStatusAggregate(invoice);
    return aggregate.toDTO();
  }
}
