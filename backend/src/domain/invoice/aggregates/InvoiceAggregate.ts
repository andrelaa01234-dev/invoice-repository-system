import { Invoice } from "../entities/Invoice";
import { InvoiceLine } from "../entities/InvoiceLine";
import { genInvoiceNumber } from "../value-objects/InvoiceNumber";
import { InvoiceCreatedEvent } from "../events/InvoiceCreated";

export class InvoiceAggregate {
  static create(data: {
    invoiceNumber?: string;
    customerName: string;
    issueDate: string;
    dueDate: string;
    currency?: string;
    lines: {
      description: string;
      quantity: number;
      unitPrice: number;
      tax?: number;
    }[];
  }) {
    // generate if missing
    const invoiceNumber = data.invoiceNumber || genInvoiceNumber("INV");

    const lines = data.lines.map((l) => new InvoiceLine(l));

    const invoice = new Invoice({
      ...data,
      invoiceNumber,
      lines,
    });

    // Emit domain event
    const event = new InvoiceCreatedEvent(invoice);
    event.dispatch();

    return invoice;
  }
}
