import { IAuthService } from "./auth.service.inter";
import bcrypt from "bcrypt";
import { sendEmailVerification } from './email.service';

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ? Number(process.env.JWT_EXPIRES_IN) : 3600;

import { IPublicUser } from "../types/user.type";
import {
    IAccessTokenPayload,
  ILoginUserDTO,
  IRegisterUserDTO,
  ITokenResponse,
  IAuthUser
} from "../types/auth.type";

import { IUserRepository } from "../repositories/user.repo.inter";

import { generateToken } from '../lib/jwt';

export class AuthService implements IAuthService {
  constructor(private UserRepository: IUserRepository) {}

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  private async comparePassword(
    password: string,
    hashPassword: string
  ): Promise<boolean> {
    return bcrypt.compare(password, hashPassword);
  }

  async register(registerDTO: IRegisterUserDTO): Promise<IPublicUser> {
    const isEmailExists = await this.UserRepository.isEmailExist(registerDTO.email);

    if (isEmailExists) {
      throw new Error("Email da ton tai");
    }

    const passwordHash: string = await this.hashPassword(registerDTO.password);


    const newUser: IPublicUser | null = await this.UserRepository.create({
      ...registerDTO,
      passwordHash: passwordHash,
    });

    return newUser;
  }

  async login(loginDTO: ILoginUserDTO): Promise<ITokenResponse> {
    // Tìm user bằng email
    const foundUser: IAuthUser | null = await this.UserRepository.findUserByEmail(loginDTO.email);

    if (!foundUser) {
        throw new Error("Sai email hoac mat khau");
    }

    if (!foundUser.isActive) {
      throw new Error("Tài khoản của bạn đã bị khóa hoặc vô hiệu hóa.");
    }

    // so sánh mật khẩu
    const isPassEqual = await this.comparePassword(loginDTO.password, foundUser.passwordHash);
    if (!isPassEqual) {
        throw new Error("Sai email hoac mat khau");
    }
    

    // Chuyển Public User để loại password
    const publicUser: IPublicUser = {
        email: foundUser.email,
        role: foundUser.role,
        userId: foundUser.userId
    }

    const tokenPayload: IAccessTokenPayload = {
        userId: publicUser.userId,
        email: publicUser.email,
        role: publicUser.role,
    }

    const accessToken: string = generateToken(tokenPayload);

    const tokenResponse: ITokenResponse = {
        token: {
            accessToken: accessToken,
            expiresIn: JWT_EXPIRES_IN
        },
        user: publicUser
    }

    return tokenResponse;
  }
}