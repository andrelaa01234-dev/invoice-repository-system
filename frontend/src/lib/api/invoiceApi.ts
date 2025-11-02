// src/api/invoiceApi.ts
import { crudService } from "./crudService";

export const InvoiceApi = {
  getAll: () => crudService.getAll("/invoices"),
  getOne: (id: string) => crudService.getOne("/invoices/all/details", id),
  create: (data: any) => crudService.create("/invoices", data),
  update: (id: string, data: any) => crudService.update("/invoices", id, data),
  remove: (id: string) => crudService.remove("/invoices", id),
};
