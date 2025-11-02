import { Invoice } from "../entities/Invoice";
import { INVOICE_STATUS } from "@shared/constants/InvoiceConstants";
import { Payment } from "@domain/payment/entities/Payment";

export class InvoiceFetchAggregate {
  private invoice: Invoice;
  private payments: Payment[] = [];

  constructor(invoice: Invoice, payments: Payment[] = []) {
    this.invoice = invoice;
    this.payments = payments;
  }

  // --- Aggregation: Attach payments ---
  withPayments(payments: Payment[]): InvoiceFetchAggregate {
    this.payments = payments;
    return this;
  }

  // --- Computed domain properties ---
  get totalPaid(): number {
    return this.payments.reduce((sum, p) => sum + Number(p.amount), 0);
  }

  get balance(): number {
    return Number((this.invoice.totalAmount - this.totalPaid).toFixed(2));
  }

  get status(): string {
    if (this.balance === 0) return INVOICE_STATUS.PAID;
    if (this.totalPaid > 0) return INVOICE_STATUS.PARTIALLY_PAID;
    return INVOICE_STATUS.ISSUED;
  }

  // --- DTO for application layer ---
  toDTO() {
    return {
      id: this.invoice.id,
      invoiceNumber: this.invoice.invoiceNumber,
      customerName: this.invoice.customerName,
      customerEmail: (this.invoice as any).customerEmail,
      totalAmount: this.invoice.totalAmount,
      totalPaid: this.totalPaid,
      balance: this.balance,
      paymentsCount: this.payments.length,
      status: this.status,
      issueDate: this.invoice.issueDate,
      dueDate: this.invoice.dueDate,
      createdAt: (this.invoice as any).createdAt,
    };
  }

  // --- Optional: domain behavior ---
  pay(amount: number) {
    this.invoice.pay(amount);
  }
}
