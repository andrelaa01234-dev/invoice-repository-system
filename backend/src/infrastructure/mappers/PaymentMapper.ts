export const toPrismaPayment = (p: any) => ({
  id: p.id,
  invoiceId: p.invoiceId,
  amount: Number(p.amount),
  currency: p.currency || "INR",
  method: p.method,
  reference: p.reference,
  paidAt: p.paidAt ? new Date(p.paidAt) : new Date(),
  createdById: p.createdById,
});

export const toDomainPayment = (p: any) => {
  if (!p) return null;
  return {
    id: p.id,
    invoiceId: p.invoiceId,
    amount: Number(p.amount),
    currency: p.currency,
    method: p.method,
    reference: p.reference,
    paidAt: p.paidAt,
    createdById: p.createdById,
  };
};
