// src/application/validators/PaymentUseCaseValidator.ts
import { PaymentRepository } from "@application/ports/PaymentRepository";
import { InvoiceRepository } from "@application/ports/InvoiceRepository";
import { Money } from "@domain/payment/value-objects/Money";
import { AppError } from "@shared/errors/AppError";

export class PaymentUseCaseValidator {
  private paymentRepo: PaymentRepository;
  private invoiceRepo: InvoiceRepository;

  constructor(paymentRepo: PaymentRepository, invoiceRepo: InvoiceRepository) {
    this.paymentRepo = paymentRepo;
    this.invoiceRepo = invoiceRepo;
  }

  async validateCreate(payment: any) {
    // 1. Validate amount
    if (payment.amount == null || isNaN(payment.amount)) {
      throw new AppError("Payment amount must be a valid number", 400);
    }
    if (payment.amount <= 0) {
      throw new AppError("Payment amount must be greater than zero", 400);
    }

    // 2. Fetch related invoice (through repository)
    const invoice = await this.invoiceRepo.findById(payment.invoiceId);
    if (!invoice) throw new AppError("Invoice not found", 404);

    // 3. Validate currency
    if (!payment.currency) {
      throw new AppError("Payment currency is required", 400);
    }
    if (invoice.currency !== payment.currency) {
      throw new AppError(
        `Currency mismatch: invoice uses ${invoice.currency}, payment is ${payment.currency}`,
        400,
      );
    }

    // 4. Calculate balance and compare
    const balance = new Money(invoice.remainingBalance ?? invoice.totalAmount, invoice.currency);
    const payAmount = new Money(Number(payment.amount), payment.currency);

    if (balance.amount <= 0) {
      throw new AppError("Invoice is already fully paid", 400);
    }

    if (payAmount.greaterThan(balance)) {
      throw new AppError(
        `Payment exceeds remaining balance of ${balance.amount} ${balance.currency}`,
        400,
      );
    }

    return true;
  }
}
