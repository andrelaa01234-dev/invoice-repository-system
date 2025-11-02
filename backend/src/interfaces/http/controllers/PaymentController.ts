import { Request, Response, NextFunction } from "express";
import { InvoiceRepositoryImpl } from "@infrastructure/repositories/InvoiceRepositoryImpl";
import { PaymentRepositoryImpl } from "@infrastructure/repositories/PaymentRepositoryImpl";
import { CreatePaymentUseCase } from "@application/usecases/payment/CreatePaymentUseCase";
import { UpdatePaymentUseCase } from "@application/usecases/payment/UpdatePaymentUseCase";
import { DeletePaymentUseCase } from "@application/usecases/payment/DeletePaymentUseCase";
import { GetPaymentUseCase } from "@application/usecases/payment/GetPaymentUseCase";
import { ApiResponse } from "@shared/utils/ApiResponse";
import { GetPaymentsUseCase } from "@application/usecases/payment/GetPaymentsUseCase";

const paymentRepo = new PaymentRepositoryImpl();
const invoiceRepo = new InvoiceRepositoryImpl();

export class PaymentController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const uc = new CreatePaymentUseCase(paymentRepo, invoiceRepo);
      const payload = { ...req.body, createdById: user?.id };

      const created = await uc.execute(payload);
      return ApiResponse.success(res, "Payment created successfully", created, 201);
    } catch (err) {
      next(err);
    }
  }

  static async getForInvoice(req: Request, res: Response, next: NextFunction) {
    try {
      const { invoiceId } = req.params;
      const useCase = new GetPaymentUseCase(paymentRepo, invoiceRepo);

      const result = await useCase.execute(invoiceId);
      return ApiResponse.success(res, "Payments retrieved successfully", result);
    } catch (err) {
      next(err);
    }
  }

  static async updateById(req: Request, res: Response, next: NextFunction) {
    try {
      const num = req.params.id;
      const payload = req.body;
      const uc = new UpdatePaymentUseCase(paymentRepo, invoiceRepo);

      const updated = await uc.execute(num, payload);
      return ApiResponse.success(res, `Payment for invoice ${num} updated successfully`, updated);
    } catch (err) {
      next(err);
    }
  }

  static async deleteById(req: Request, res: Response, next: NextFunction) {
    try {
      const num = req.params.id;
      const uc = new DeletePaymentUseCase(paymentRepo, invoiceRepo);

      await uc.execute(num);
      return ApiResponse.success(res, `Payments for invoice ${num} deleted successfully`, {});
    } catch (err) {
      next(err);
    }
  }
  static async getAllWithInvoices(req: Request, res: Response, next: NextFunction) {
    try {
      const useCase = new GetPaymentsUseCase(paymentRepo, invoiceRepo);
      const data = await useCase.execute();
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}
