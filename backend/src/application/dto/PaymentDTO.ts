export interface PaymentDTO {
  id?: string;
  invoiceId?: string | null;
  amount: number;
  currency?: string;
  method: string;
  reference?: string;
  paidAt?: string;
  createdById?: string;
}
