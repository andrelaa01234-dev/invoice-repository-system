import { Invoice } from "../entities/Invoice";
import { INVOICE_STATUS } from "@shared/constants/InvoiceConstants";

export class InvoiceStatusAggregate {
  private invoice: Invoice;

  constructor(invoice: Invoice) {
    this.invoice = invoice;
  }

  get totalAmount(): number {
    return Number(this.invoice.totalAmount);
  }

  get remainingBalance(): number {
    return Number(this.invoice.balance);
  }

  get amountPaid(): number {
    return Number((this.totalAmount - this.remainingBalance).toFixed(2));
  }

  get status(): string {
    const totalAmount = this.totalAmount;
    const amountPaid = this.amountPaid;

    if (amountPaid === 0) return INVOICE_STATUS.ISSUED;
    if (amountPaid < totalAmount) return INVOICE_STATUS.PARTIALLY_PAID;
    return INVOICE_STATUS.PAID;
  }

  toDTO() {
    return {
      totalAmount: this.totalAmount,
      amountPaid: this.amountPaid,
      remainingBalance: this.remainingBalance,
      status: this.status,
    };
  }
}
