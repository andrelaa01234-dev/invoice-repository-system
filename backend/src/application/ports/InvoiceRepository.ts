import { InvoiceDTO } from "../dto/InvoiceDTO";

export interface InvoiceRepository {
  create(invoice: InvoiceDTO & { totalAmount?: number }): Promise<any>;
  findById(id: string): Promise<any | null>;
  findByNumber(number: string): Promise<any | null>;
  update(id: string, patch: Partial<any>): Promise<any>;
  listAllByUser(userId: string): Promise<any[]>;
  listAll(): Promise<any[]>;
  /** Deletes invoice by ID (only if unpaid) */
  deleteById(id: string): Promise<{ success: boolean; message: string }>;
  /** Deletes invoice by invoice number (only if unpaid) */
  deleteByNumber(number: string): Promise<{ success: boolean; message: string }>;
}
