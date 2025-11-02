import { InvoiceLine } from "./InvoiceLine";

export type InvoiceStatus = "Issued" | "PartiallyPaid" | "Paid";

export class Invoice {
  public id?: string;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(
    public invoiceNumber: string,
    public clientName: string,
    public currency: string,
    public taxPercent: number,
    public lines: InvoiceLine[],
    public status: InvoiceStatus = "Issued",
  ) {}

  get subTotal(): number {
    return this.lines.reduce((s, l) => s + l.lineTotal, 0);
  }

  get taxAmount(): number {
    return (this.subTotal * this.taxPercent) / 100;
  }

  get total(): number {
    return +(this.subTotal + this.taxAmount).toFixed(2);
  }
}
