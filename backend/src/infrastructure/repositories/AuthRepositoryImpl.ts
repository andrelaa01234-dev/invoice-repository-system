import { AuthRepository } from "@application/ports/AuthRepository";
import { prisma } from "@config/database";
import { User } from "@prisma/client";

export class AuthRepositoryImpl implements AuthRepository {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  async createUser(data: { email: string; password: string; name: string }): Promise<User> {
    return prisma.user.create({ data });
  }
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }
  async deleteById(id: string): Promise<{ success: boolean; message: string }> {
    try {
      await prisma.user.delete({ where: { id } });
      return { success: true, message: "User deleted successfully" };
    } catch (error) {
      return { success: false, message: "Error deleting user" };
    }
  }
}
