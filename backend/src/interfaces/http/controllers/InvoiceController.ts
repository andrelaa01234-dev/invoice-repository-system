import { Request, Response, NextFunction } from "express";
import { InvoiceRepositoryImpl } from "@infrastructure/repositories/InvoiceRepositoryImpl";
import { AppError } from "@shared/errors/AppError";
import { CreateInvoiceUseCase } from "@application/usecases/invoice/CreateInvoiceUseCase";
import { GetInvoiceUseCase } from "@application/usecases/invoice/GetInvoiceUseCase";
import { ApiResponse } from "@shared/utils/ApiResponse";
import { GetInvoicesUseCase } from "@application/usecases/invoice/GetInvoicesUseCase";
import { PaymentRepositoryImpl } from "@infrastructure/repositories/PaymentRepositoryImpl";
import { DownloadInvoicePdfUseCase } from "@application/usecases/invoice/DownloadInvoicePdfUseCase";
import { UpdateInvoiceUseCase } from "@application/usecases/invoice/UpdateInvoiceUseCase";

const invoiceRepo = new InvoiceRepositoryImpl();
const paymentRepo = new PaymentRepositoryImpl();

export class InvoiceController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const uc = new CreateInvoiceUseCase(invoiceRepo);
      const payload = { ...req.body, createdById: user?.id };
      const result = await uc.execute(payload);

      return ApiResponse.success(res, "Invoice created successfully", result, 201);
    } catch (err) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const uc = new GetInvoiceUseCase(invoiceRepo);
      const summary = await uc.execute(id);

      return ApiResponse.success(res, "Invoice retrieved successfully", summary);
    } catch (err) {
      next(err);
    }
  }

  static async getAllDetailsById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const details = await invoiceRepo.findById(id);
      if (!details) throw new AppError("Invoice not found", 404);
      return ApiResponse.success(res, "Invoice retrieved successfully", details);
    } catch (err) {
      next(err);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const patch = req.body;

      const useCase = new UpdateInvoiceUseCase(invoiceRepo);
      const updated = await useCase.execute({ id, patch });

      return ApiResponse.success(res, "Invoice updated successfully", updated);
    } catch (err) {
      next(err);
    }
  }

  static async listAll(req: Request, res: Response, next: NextFunction) {
    try {
      const uc = new GetInvoicesUseCase(invoiceRepo, paymentRepo);
      const summary = await uc.execute();

      return ApiResponse.success(res, "Invoices retrieved successfully", summary);
    } catch (err) {
      next(err);
    }
  }

  static async deleteById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id;
      const invoice = await invoiceRepo.findById(id);

      if (!invoice) throw new AppError("Invoice not found", 404);

      await invoiceRepo.deleteById(invoice.id);

      return ApiResponse.success(res, `Invoice ${id} deleted successfully`, {});
    } catch (err) {
      next(err);
    }
  }
  static async downloadPdfById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const useCase = new DownloadInvoicePdfUseCase(invoiceRepo);
      await useCase.execute(id, res);
    } catch (err) {
      next(err);
    }
  }
}
