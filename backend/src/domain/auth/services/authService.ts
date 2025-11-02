// src/modules/auth/services/AuthService.ts
import { hashPassword, comparePassword } from "@shared/utils/password";
import { signJwt } from "@shared/utils/jwt";
import { AppError } from "@shared/errors/AppError";
import { User } from "@prisma/client";

export class AuthService {
  async hashPassword(password: string) {
    return hashPassword(password);
  }

  async comparePasswords(plain: string, hashed: string) {
    return comparePassword(plain, hashed);
  }

  generateToken(user: User): string {
    return signJwt({ email: user.email }, user.id);
  }

  ensureUserExists(user: User | null) {
    if (!user) throw new AppError("Invalid credentials", 401);
  }
}
