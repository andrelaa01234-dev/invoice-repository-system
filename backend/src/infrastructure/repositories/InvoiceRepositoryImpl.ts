import { InvoiceRepository } from "../../application/ports/InvoiceRepository";
import prisma from "../db/prismaClient";
import { toPrismaInvoice, toDomainInvoice } from "../mappers/InvoiceMapper";
import { AppError } from "../../shared/errors/AppError";

export class InvoiceRepositoryImpl implements InvoiceRepository {
  async create(invoice: any) {
    const data = toPrismaInvoice(invoice);
    const created = await prisma.invoice.create({ data, include: { lines: true } });
    return toDomainInvoice(created);
  }

  async findById(id: string) {
    const inv = await prisma.invoice.findUnique({
      where: { id },
      include: { lines: true, payments: true },
    });
    return inv ? toDomainInvoice(inv) : null;
  }

  async findByNumber(number: string) {
    const inv = await prisma.invoice.findUnique({
      where: { invoiceNumber: number },
      include: { lines: true, payments: true },
    });
    return inv ? toDomainInvoice(inv) : null;
  }

  async update(id: string, data: any) {
    const updated = await prisma.invoice.update({
      where: { id },
      data,
      include: { lines: true, payments: true },
    });
    return toDomainInvoice(updated);
  }

  async listAll() {
    const list = await prisma.invoice.findMany({
      include: { lines: true, payments: true },
    });
    return list.map(toDomainInvoice);
  }

  async listAllByUser(userId: string) {
    const list = await prisma.invoice.findMany({
      where: { createdById: userId },
      include: {
        lines: true,
        payments: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return list.map(toDomainInvoice);
  }

  async deleteById(id: string) {
    const payments = await prisma.payment.findMany({
      where: { invoiceId: id },
      select: { id: true },
    });
    if (payments.length > 0) {
      throw new AppError("Cannot delete invoice with applied payments", 400);
    }

    await prisma.invoiceLine.deleteMany({ where: { invoiceId: id } });
    await prisma.invoice.delete({ where: { id } });

    return { success: true, message: "Invoice deleted successfully" };
  }

  async deleteByNumber(number: string) {
    const invoice = await prisma.invoice.findUnique({ where: { invoiceNumber: number } });
    if (!invoice) {
      throw new AppError("Invoice not found", 404);
    }

    const payments = await prisma.payment.findMany({
      where: { invoiceId: invoice.id },
      select: { id: true },
    });

    if (payments.length > 0) {
      throw new AppError("Cannot delete invoice with applied payments", 400);
    }

    await prisma.invoiceLine.deleteMany({ where: { invoiceId: invoice.id } });
    await prisma.invoice.delete({ where: { id: invoice.id } });

    return { success: true, message: `Invoice ${number} deleted successfully` };
  }
}
