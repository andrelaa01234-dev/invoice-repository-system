export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginUserDTO {
  email: string;
  password: string;
}

export interface UpdateUserDTO {
  id: string;
  name?: string;
  email?: string;
  password?: string;
}

export interface UserResponseDTO {
  id: string;
  name?: string;
  email: string;
  createdAt: Date;
}

export interface AuthResponseDTO {
  user: UserResponseDTO;
  accessToken: string;
  refreshToken?: string;
}
