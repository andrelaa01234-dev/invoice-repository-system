import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { AppError } from "@shared/errors/AppError";
import { UpdateInvoiceDTO } from "@application/dto/InvoiceDTO";
import { InvoiceLine } from "@domain/invoice/entities/InvoiceLine";
import { InvoiceUpdateAggregate } from "@domain/invoice/aggregates/InvoiceupdateAggregate";

export class UpdateInvoiceUseCase {
  constructor(private invoiceRepo: InvoiceRepository) {}

  async execute({ id, patch }: UpdateInvoiceDTO) {
    const existing = await this.invoiceRepo.findById(id);
    if (!existing) throw new AppError("Invoice not found", 404);

    // Build updated lines
    const updatedLines =
      patch.lines?.map(
        (l) =>
          new InvoiceLine({
            description: l.description,
            quantity: Number(l.quantity),
            unitPrice: Number(l.unitPrice),
            tax: Number(l.tax ?? 0),
          }),
      ) ?? existing.lines;

    // Create domain aggregate and update its state
    const aggregate = new InvoiceUpdateAggregate({
      id: existing.id,
      customerName: patch.customerName ?? existing.customerName,
      customerEmail: patch.customerEmail ?? existing.customerEmail,
      lines: updatedLines,
      totalPaid: existing.totalPaid ?? 0,
    });

    // Update invoice totals and status
    aggregate.updateLines(updatedLines);

    // Persist to database
    const updated = await this.invoiceRepo.update(id, aggregate.toPersistence());

    return updated;
  }
}
