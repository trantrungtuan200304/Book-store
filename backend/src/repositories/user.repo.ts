import { IPublicUser } from "../types/user.type";

import { IAuthUser, IRegisterUserDTO } from "../types/auth.type";

import {
  User as PrismaUser,
  PrismaClient,
} from "../../generated/prisma/client";

import { IUserRepository } from "./user.repo.inter";
import { UserModel } from "../types/user.model";

export class UserRepo implements IUserRepository {
  constructor(private prisma: PrismaClient) {}

  private toPublicUser(user: PrismaUser): IPublicUser {
    const userModel = new UserModel(
      user.userId,
      user.firstName,
      user.lastName,
      user.email,
      user.role,
      user.isActive
    );
    return {
      userId: userModel.userId,
      email: userModel.email,
      role: userModel.role,
    };
  }

  // Tạo khách hàng
  async create(
    registerDTO: IRegisterUserDTO & { passwordHash: string }
  ): Promise<IPublicUser> {
    // Lấy mật khẩu ra khỏi dữ liệu khách hạng nhận vào
    const { password, ...userData } = registerDTO;

    let createdUser = await this.prisma.user.create({
      data: {
        ...userData,
        passwordHash: registerDTO.passwordHash,
      },
    });

    return this.toPublicUser(createdUser);
  }

  // Kiểm tra email có tồn tại
  async isEmailExist(email: string): Promise<boolean> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
      select: {
        userId: true,
      },
    });

    if (user === null) return false;
    return true;
  }

  // đăng nhập
  async findUserByEmail(email: string): Promise<IAuthUser | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) return null;

    const userModel = new UserModel(
      user.userId,
      user.firstName,
      user.lastName,
      user.email,
      user.role,
      user.isActive
    )

    const authUser: IAuthUser = {
      userId: userModel.userId,
      email: userModel.email,
      passwordHash: user.passwordHash,
      role: userModel.role,
      isActive: userModel.isActive,
    };

    return authUser;
  }

  // async getAllUsers(): Promise<IBaseUser[] | null> {
  //   const users = await this.prisma.user.findMany();

  //   if (!users) return null;

  //   return users;
  // }
}
