import { InvoiceDTO } from "@application/dto/InvoiceDTO";
import { InvoiceAggregate } from "../aggregates/InvoiceAggregate";

export class InvoiceService {
  static computeInvoice(dto: InvoiceDTO) {
    // Delegate invoice creation to aggregate
    const invoice = InvoiceAggregate.create({
      invoiceNumber: dto.invoiceNumber,
      customerName: dto.customerName,
      issueDate: dto.issueDate,
      dueDate: dto.dueDate,
      currency: dto.currency,
      lines: dto.lines,
    });

    return {
      lines: invoice.lines,
      totalAmount: invoice.totalAmount,
      balance: invoice.balance,
    };
  }
}
