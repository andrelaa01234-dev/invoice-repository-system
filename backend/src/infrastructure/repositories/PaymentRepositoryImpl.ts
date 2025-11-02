import { PaymentRepository } from "@application/ports/PaymentRepository";
import { prisma } from "@config/database";
import { toPrismaPayment, toDomainPayment } from "@infrastructure/mappers/PaymentMapper";
import { PAYMENT_STATUS } from "@shared/constants/PaymentConstants";

export class PaymentRepositoryImpl implements PaymentRepository {
  async create(payment: any) {
    const data = toPrismaPayment({
      ...payment,
      status: payment.status ?? PAYMENT_STATUS.PENDING,
    });

    const created = await prisma.payment.create({ data });
    return toDomainPayment(created);
  }

  async findById(id: string) {
    const p = await prisma.payment.findUnique({ where: { id } });
    return p ? toDomainPayment(p) : null;
  }

  async listForInvoice(invoiceId: string) {
    const payments = await prisma.payment.findMany({
      where: { invoiceId },
      orderBy: { paidAt: "desc" },
    });
    return payments;
  }

  async update(id: string, patch: any) {
    const updated = await prisma.payment.update({
      where: { id },
      data: patch,
    });
    return toDomainPayment(updated);
  }

  async deleteById(id: string) {
    const deleted = await prisma.payment.delete({
      where: { id },
    });

    return {
      success: true,
      deletedCount: deleted ? 1 : 0,
    };
  }

  async listForInvoiceNumber(invoiceNumber: string) {
    const list = await prisma.payment.findMany({
      where: { invoice: { invoiceNumber } },
      include: { invoice: true },
    });
    return list.map(toDomainPayment);
  }
}
