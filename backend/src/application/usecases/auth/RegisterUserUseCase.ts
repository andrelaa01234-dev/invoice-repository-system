import { AppError } from "@shared/errors/AppError";
import { hashPassword } from "@shared/utils/password";
import { signJwt } from "@shared/utils/jwt";
import { AuthRepository } from "@application/ports/AuthRepository";
import { CreateUserDTO, AuthResponseDTO } from "@application/dto/AuthDTO";

export class RegisterUserUseCase {
  constructor(private authRepo: AuthRepository) {}

  async execute(data: CreateUserDTO): Promise<AuthResponseDTO> {
    const existing = await this.authRepo.findByEmail(data.email);
    if (existing) throw new AppError("User already exists", 400);

    const hashed = await hashPassword(data.password);
    const user = await this.authRepo.createUser({
      ...data,
      password: hashed,
    });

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
