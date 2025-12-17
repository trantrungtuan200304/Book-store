import { Request, Response } from "express";

import { IPublicCategory } from "../types/category.type";

import { ICategoryService } from "../services/category.service.inter";

export class CategoryController {
  constructor(private categoryService: ICategoryService) {}

  public getAllCategories = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result =
        await this.categoryService.getAllCategories({
          page,
          limit,
        });

      res.status(200).json({
        message: "Lấy danh sách danh mục thành công",
        data: result.categories,
        meta: {
          page: result.page,
          limit: result.limit,
          totalCount: result.totalCount,
          totalPages: Math.ceil(result.totalCount / result.limit),
        }
      });
    } catch (error) {
      console.error("Lỗi khi lấy danh sách danh mục:", error);

      // Nếu đây là lỗi không xác định (Internal Server Error)
      res.status(500).json({
        message: "Lỗi máy chủ nội bộ. Vui lòng thử lại sau.",
      });
    }
  };

  public createCategory = async (req: Request, res: Response) => {
    const { categoryName } = req.body;

    if (!categoryName) {
      res.status(400).json({
        message: "Tên danh mục không được để trống.",
      });
      return; // Quan trọng: Kết thúc hàm
    }

    try {
      const createdCategory = await this.categoryService.createCategory(
        categoryName
      );

      res.status(201).json({
        message: "Tạo thành công danh mục ",
        data: createdCategory,
      });
    } catch (error) {
      if (error instanceof Error && error.message.includes("đã tồn tại")) {
        res.status(409).json({
          // 409 Conflict: Tài nguyên đã tồn tại
          message: error.message,
        });
        return;
      }

      // Xử lý lỗi chung (500 Internal Server Error)
      console.error("Lỗi khi tạo danh mục:", error);
      res.status(500).json({
        message: "Lỗi máy chủ nội bộ. Không thể tạo danh mục.",
      });
    }
  };

  public getCategoryById = async (req: Request, res: Response) => {
    const categoryId = parseInt(req.params.categoryId as string);

    if (isNaN(categoryId) || categoryId <= 0) {
      res.status(400).json({
        message: "ID danh mục không hợp lệ.",
      });
      return;
    }

    try {
      const foundedCategory = await this.categoryService.getCategoryById(
        categoryId
      );

      // 4. ✅ Xử lý trường hợp KHÔNG tìm thấy (404 Not Found)
      if (!foundedCategory) {
        res.status(404).json({
          message: `Không tìm thấy danh mục với ID: ${categoryId}.`,
        });
        return;
      }

      // 5. Phản hồi thành công (200 OK)
      res.status(200).json({
        message: "Tìm danh mục thành công.", // ✅ Sửa lỗi thông báo
        data: foundedCategory,
      });
    } catch (error) {
      // 6. Xử lý lỗi chung (500 Internal Server Error)
      console.error("Lỗi khi tìm danh mục:", error);
      res.status(500).json({
        message: "Lỗi máy chủ nội bộ. Vui lòng thử lại sau.",
      });
    }
  };

  public disableCategory = async (req: Request, res: Response) => {
    const categoryId = parseInt(req.params.categoryId as string);

    if (isNaN(categoryId) || categoryId <= 0) {
      res.status(400).json({
        message: "ID danh mục không hợp lệ.",
      });
      return;
    }

    try {
      await this.categoryService.disableCategory(categoryId);

      res.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message.includes("NOT_FOUND")) {
        // Nếu Service đảm bảo ném lỗi khi ID không tồn tại
        res.status(404).json({
          message: `Không tìm thấy danh mục với ID: ${categoryId} để vô hiệu hóa.`,
        });
        return;
      }

      // Xử lý lỗi chung (Internal Server Error)
      console.error(`Lỗi khi vô hiệu hóa danh mục ${categoryId}:`, error);
      res.status(500).json({
        message: "Lỗi máy chủ nội bộ. Vui lòng thử lại sau.",
      });
    }
  };
}
