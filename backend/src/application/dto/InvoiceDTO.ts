import { InvoiceLineDTO } from "./InvoiceLineDTO";

export interface InvoiceDTO {
  id?: string;
  invoiceNumber?: string;
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  currency?: string;
  customerName: string;
  customerEmail?: string;
  lines: InvoiceLineDTO[];
  createdById?: string;
  balance: number;
}

export interface UpdateInvoiceDTO {
  id: string;
  patch: {
    customerName?: string;
    customerEmail?: string;
    lines?: {
      description: string;
      quantity: number;
      unitPrice: number;
      tax?: number;
    }[];
  };
}
