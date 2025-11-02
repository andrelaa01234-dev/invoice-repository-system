import { User } from "@prisma/client";

export interface AuthRepository {
  /**
   * Finds a user by email.
   * @param email The email address to look up.
   * @returns The user object if found, otherwise null.
   */
  findByEmail(email: string): Promise<User | null>;

  /**
   * Creates a new user in the database.
   * @param data Object containing email, password, and name.
   * @returns The newly created user.
   */
  createUser(data: { email: string; password: string; name: string }): Promise<User>;

  /**
   * Finds a user by their unique ID.
   * @param id The user’s UUID or primary key.
   * @returns The user object if found, otherwise null.
   */
  findById(id: string): Promise<User | null>;

  /**
   * Deletes a user by ID.
   * (You might not need this now, but it’s useful for future admin or cleanup operations.)
   */
  deleteById(id: string): Promise<{ success: boolean; message: string }>;
}
