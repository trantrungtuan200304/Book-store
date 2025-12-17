import {
  User as PrismaUser,
} from "../../generated/prisma/client";


// Định nghĩa kiểu dữ liệu an toàn
export type IPublicUser = Pick<
  PrismaUser,
  "userId"
  | "email"
  | "role"
>;

// Kiểu dữ liệu khi tạo khách hàng



