export const genInvoiceNumber = (prefix = "INV") => {
  const ts = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${ts}-${r}`;
};
