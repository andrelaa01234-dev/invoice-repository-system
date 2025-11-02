import { InvoiceLine } from "../entities/InvoiceLine";
import { INVOICE_STATUS } from "@shared/constants/InvoiceConstants";

export class InvoiceUpdateAggregate {
  id: string;
  customerName: string;
  customerEmail: string;
  lines: InvoiceLine[];
  totalAmount: number;
  totalPaid: number;
  balance: number;
  status: string;

  constructor(params: {
    id: string;
    customerName: string;
    customerEmail: string;
    lines: InvoiceLine[];
    totalAmount?: number;
    totalPaid?: number;
    balance?: number;
    status?: string;
  }) {
    this.id = params.id;
    this.customerName = params.customerName;
    this.customerEmail = params.customerEmail;
    this.lines = params.lines;
    this.totalAmount = params.totalAmount ?? this.calculateTotalAmount();
    this.totalPaid = params.totalPaid ?? 0;
    this.balance = params.balance ?? this.calculateBalance();
    this.status = params.status ?? this.determineStatus();
  }

  private calculateTotalAmount(): number {
    return this.lines.reduce((sum, line) => {
      const taxMultiplier = 1 + Number(line.tax) / 100;
      const lineTotal = Number(line.quantity) * Number(line.unitPrice) * taxMultiplier;
      return sum + lineTotal;
    }, 0);
  }

  private calculateBalance(): number {
    return Number((this.totalAmount - this.totalPaid).toFixed(2));
  }

  private determineStatus(): string {
    const { totalAmount, balance } = this;

    if (balance === totalAmount) return INVOICE_STATUS.ISSUED;
    if (balance > 0 && balance < totalAmount) return INVOICE_STATUS.PARTIALLY_PAID;
    if (balance <= 0) return INVOICE_STATUS.PAID;
    return INVOICE_STATUS.ISSUED;
  }

  /** Updates invoice lines and recalculates totals/status */
  updateLines(newLines: InvoiceLine[]): void {
    this.lines = newLines;
    this.totalAmount = this.calculateTotalAmount();
    this.balance = this.calculateBalance();
    this.status = this.determineStatus();
  }

  /** Converts to a persistence (Prisma) object */
  toPersistence() {
    return {
      customerName: this.customerName,
      customerEmail: this.customerEmail,
      totalAmount: this.totalAmount,
      balance: this.balance,
      status: this.status,
      lines: {
        deleteMany: {},
        create: this.lines.map((l) => {
          const taxMultiplier = 1 + Number(l.tax) / 100;
          const total = Number(l.quantity) * Number(l.unitPrice) * taxMultiplier;
          return {
            description: l.description,
            quantity: l.quantity,
            unitPrice: l.unitPrice,
            tax: l.tax,
            total: Number(total.toFixed(2)),
          };
        }),
      },
    };
  }
}
