import { PaymentDTO } from "../dto/PaymentDTO";

export interface PaymentRepository {
  create(payment: PaymentDTO): Promise<any>;
  findById(id: string): Promise<any | null>;
  listForInvoice(invoiceId: string): Promise<any[]>;
  /** Update payment by ID */
  update(id: string, patch: Partial<PaymentDTO>): Promise<any>;
  /** Delete payment linked to an invoice */
  deleteById(id: string): Promise<{ success: boolean; deletedCount: number }>;
  /** Optional: list payments for invoice number (join) */
  listForInvoiceNumber?(invoiceNumber: string): Promise<any[]>;
}
