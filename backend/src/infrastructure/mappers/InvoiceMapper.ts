import { INVOICE_STATUS } from "@shared/constants/InvoiceConstants";

export const toPrismaInvoice = (p: any) => {
  return {
    id: p.id,
    invoiceNumber: p.invoiceNumber,
    issueDate: new Date(p.issueDate),
    dueDate: new Date(p.dueDate),
    status: p.status || INVOICE_STATUS.ISSUED,
    totalAmount: Number(p.totalAmount),
    balance: p.balance !== undefined ? Number(p.balance) : Number(p.totalAmount),
    currency: p.currency || "INR",
    customerName: p.customerName,
    customerEmail: p.customerEmail,
    createdById: p.createdById,
    lines: {
      create: (p.lines || []).map((l: any) => ({
        id: l.id,
        description: l.description,
        quantity: l.quantity,
        unitPrice: Number(l.unitPrice),
        tax: l.tax ? Number(l.tax) : 0,
        total: Number(l.total),
      })),
    },
  };
};

export const toDomainInvoice = (inv: any) => {
  if (!inv) return null;
  return {
    id: inv.id,
    invoiceNumber: inv.invoiceNumber,
    issueDate: inv.issueDate,
    dueDate: inv.dueDate,
    status: inv.status,
    totalAmount: Number(inv.totalAmount),
    balance: Number(inv.balance),
    currency: inv.currency,
    customerName: inv.customerName,
    customerEmail: inv.customerEmail,
    lines: (inv.lines || []).map((l: any) => ({
      id: l.id,
      description: l.description,
      quantity: l.quantity,
      unitPrice: Number(l.unitPrice),
      tax: l.tax ? Number(l.tax) : 0,
      total: Number(l.total),
    })),
    createdById: inv.createdById,
  };
};
