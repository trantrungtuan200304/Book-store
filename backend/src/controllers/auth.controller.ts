import type { Request, Response } from "express";
import { IAuthService } from "../services/auth.service.inter";
import { IRegisterUserDTO, ILoginUserDTO } from "../types/auth.type";

export class AuthController {
  constructor(private authService: IAuthService) {}

  public register = async (req: Request, res: Response): Promise<void> => {
    const registerDTO: IRegisterUserDTO = req.body;

    try {
      const authReponse = await this.authService.register(registerDTO);

      res.status(201).json({
        message: "Dang ky thanh cong",
        ...authReponse,
      });
    } catch (error: any) {
      if (error.message.includes("Email da ton tai")) {
        res.status(409).json({ message: error.message });
        return;
      }

      console.error("Loi khi dang ky: ", error);
      res.status(500).json({ message: "Loi server noi bo" });
    }
  };

  public login = async (req: Request, res: Response): Promise<void> => {
    const loginDTO: ILoginUserDTO = req.body;
    console.log(loginDTO);
    try {
      const tokenResponse = await this.authService.login(loginDTO);

      res.status(200).json({
        message: "Dang nhap thanh cong",
        ...tokenResponse,
      });
    } catch (error: any) {
      // Lỗi email không tồn tại
      if (error.message.includes("Email chưa đăng ký")) {
        res.status(404).json({ message: error.message });
        return;
      }

      // Lỗi sai mật khẩu hoặc email
      if (error.message.includes("Sai email hoặc mật khẩu")) {
        res.status(401).json({ message: error.message });
        return;
      }

      console.error("Lỗi khi đăng nhập:", error);

      res.status(500).json({
        message: "Lỗi server nội bộ",
      });
    }
  };
}
