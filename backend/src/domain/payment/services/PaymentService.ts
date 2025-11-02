// import { InvoiceRepository } from '../../../application/ports/InvoiceRepository';
// import { PaymentRepository } from '../../../application/ports/PaymentRepository';

// export class PaymentService {
//   constructor(private invoiceRepo: InvoiceRepository, private paymentRepo: PaymentRepository) {}

//   async applyPaymentToInvoice(invoiceId: string, amount: number) {
//     const invoice = await this.invoiceRepo.findById(invoiceId);
//     if (!invoice) throw new Error('Invoice not found');

//     // compute current total paid
//     const payments = await this.paymentRepo.findByInvoiceId(invoiceId);
//     const paidSoFar = payments.reduce((s, p) => s + p.amount, 0);
//     const remaining = +(invoice.total - paidSoFar);

//     if (amount <= 0) throw new Error('Payment amount must be greater than zero');
//     if (amount > remaining) throw new Error('Payment amount exceeds remaining balance');

//     // After validation, we let UseCase persist Payment; UseCase then will call updateInvoiceStatus
//   }

//   updateInvoiceStatus(invoiceId: string) {
//     // this function calculates total payments and sets invoice.status to PartiallyPaid or Paid
//     // called by use cases after create/update/delete payment
//   }
// }

import { Payment } from "../entities/Payment";

export class PaymentService {
  static validateAndNormalize(payment: Payment) {
    if (payment.amount <= 0) throw new Error("Amount must be > 0");
    payment.amount = Number(payment.amount.toFixed(2));
    return payment;
  }
}
