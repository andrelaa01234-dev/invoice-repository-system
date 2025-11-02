import { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../utils/jwt";
import { AppError } from "../errors/AppError";
import { logger } from "../utils/logger";
import { prisma } from "@config/database";

export interface AuthRequest extends Request {
  user?: { id: string; email: string; name?: string };
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new AppError("Authorization header missing", 401);
    }

    const parts = authHeader.split(" ");
    if (parts.length !== 2) throw new AppError("Invalid authorization header", 401);
    const token = parts[1];

    const payload = verifyJwt(token);
    const userId = payload.sub;
    if (!userId) throw new AppError("Invalid token payload", 401);

    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) throw new AppError("User not found", 401);

    req.user = { id: user.id, email: user.email, name: user.name || undefined };
    next();
  } catch (err: any) {
    logger.warn("Auth middleware error", { error: err && (err.message || err) });
    next(err);
  }
};
