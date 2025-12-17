import { UserRole } from "../../generated/prisma/client";
import { IPublicUser } from "./user.type";

export interface IRegisterUserDTO {
  firstName: string | null;
  lastName: string;
  password: string;
  email: string;
}

export interface ILoginUserDTO {
  email: string;
  password: string;
}

export interface IAccessTokenPayload {
  userId: number;
  email: string;
  role: UserRole;

  iat?: number; // issued at
  exp?: number; // expiration
}

export interface ITokenDTO {
  accessToken: string;
  expiresIn: number; // thời gian sống token
}

export interface ITokenResponse {
  token: ITokenDTO;
  user: IPublicUser;
}

// Interface chứa pass để so sánh mật khẩu khi login
export interface IAuthUser {
  userId: number;
  email: string;
  role: UserRole;
  passwordHash: string;

  isActive: boolean;
}
