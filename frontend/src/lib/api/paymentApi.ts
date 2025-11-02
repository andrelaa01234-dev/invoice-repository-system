import { crudService } from "./crudService";

export const PaymentApi = {
  getAll: () => crudService.getAll("/payments/all"),
  getOne: (id: string) => crudService.getOne("/payments/invoice", id),
  create: (data: any) => crudService.create("/payments", data),
  update: (id: string, data: any) => crudService.update("/payments", id, data),
  remove: (id: string) => crudService.remove("/payments", id),
};
