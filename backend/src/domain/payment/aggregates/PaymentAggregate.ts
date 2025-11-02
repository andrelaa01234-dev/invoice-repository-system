import { INVOICE_STATUS } from "@shared/constants/InvoiceConstants";
import { Payment } from "@domain/payment/entities/Payment";
import { Invoice } from "@domain/invoice/entities/Invoice";

export class PaymentAggregate {
  /**
   * Apply a new payment to an invoice.
   * Updates totals and status based on current and new payments.
   */
  static applyPayment(invoice: Invoice, payments: Payment[]) {
    const totalPaid = payments.reduce((sum, p) => sum + Number(p.amount), 0);
    const totalAmount = Number(invoice.totalAmount);
    const remaining = Number((totalAmount - totalPaid).toFixed(2));

    const newStatus =
      remaining <= 0
        ? INVOICE_STATUS.PAID
        : totalPaid > 0
          ? INVOICE_STATUS.PARTIALLY_PAID
          : invoice.status;

    return {
      totalPaid,
      remaining,
      newStatus,
    };
  }

  /**
   * Recalculate totals when a payment is deleted.
   * (In practice, it's the same logic as applyPayment,
   * just semantically clearer.)
   */
  static recalculateAfterDeletion(invoice: Invoice, remainingPayments: Payment[]) {
    const totalPaid = remainingPayments.reduce((sum, p) => sum + Number(p.amount), 0);
    const totalAmount = Number(invoice.totalAmount);
    const remaining = Number((totalAmount - totalPaid).toFixed(2));

    const newStatus =
      remaining <= 0
        ? INVOICE_STATUS.PAID
        : totalPaid > 0
          ? INVOICE_STATUS.PARTIALLY_PAID
          : INVOICE_STATUS.ISSUED;

    return { totalPaid, remaining, newStatus };
  }
}
