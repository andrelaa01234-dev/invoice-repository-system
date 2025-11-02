import { AppError } from "@shared/errors/AppError";
import { comparePassword, hashPassword } from "@shared/utils/password";
import { signJwt } from "@shared/utils/jwt";
import { CreateUserDTO, AuthResponseDTO } from "@application/dto/AuthDTO";
import { AuthRepository } from "@application/ports/AuthRepository";

export class RegisterOrLoginUseCase {
  constructor(private authRepo: AuthRepository) {}

  async execute(data: CreateUserDTO): Promise<AuthResponseDTO> {
    let user = await this.authRepo.findByEmail(data.email);

    if (!user) {
      const hashed = await hashPassword(data.password);
      user = await this.authRepo.createUser({
        ...data,
        password: hashed,
      });
    } else {
      const ok = await comparePassword(data.password, user.password);
      if (!ok) throw new AppError("Invalid credentials", 401);
    }

    const token = signJwt({ email: user.email }, user.id);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name ?? undefined,
        createdAt: user.createdAt,
      },
      accessToken: token,
    };
  }
}
