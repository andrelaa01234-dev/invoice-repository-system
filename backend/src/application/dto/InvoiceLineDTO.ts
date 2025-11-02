export interface InvoiceLineDTO {
  id?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total?: number;
  tax?: number;
}
