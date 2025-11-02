// src/modules/auth/controllers/AuthController.ts
import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "@shared/utils/ApiResponse";
import { logger } from "@shared/utils/logger";
import { AuthRepositoryImpl } from "@infrastructure/repositories/AuthRepositoryImpl";
import { LoginUserUseCase } from "@application/usecases/auth/LoginUserUseCase";
import { RegisterOrLoginUseCase } from "@application/usecases/auth/RegisterOrLoginUseCase";
import { RegisterUserUseCase } from "@application/usecases/auth/RegisterUserUseCase";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const repo = new AuthRepositoryImpl();
      const useCase = new RegisterUserUseCase(repo);

      const result = await useCase.execute(req.body);
      return ApiResponse.success(res, "User registered successfully", result, 201);
    } catch (err) {
      logger.error("AuthController.register error", { error: err });
      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const repo = new AuthRepositoryImpl();
      const useCase = new LoginUserUseCase(repo);

      const result = await useCase.execute(req.body);
      return ApiResponse.success(res, "Login successful", result);
    } catch (err) {
      logger.error("AuthController.login error", { error: err });
      next(err);
    }
  }

  static async registerOrLogin(req: Request, res: Response, next: NextFunction) {
    try {
      const repo = new AuthRepositoryImpl();
      const useCase = new RegisterOrLoginUseCase(repo);

      const result = await useCase.execute(req.body);
      return ApiResponse.success(res, "User authenticated", result);
    } catch (err) {
      logger.error("AuthController.registerOrLogin error", { error: err });
      next(err);
    }
  }
}
