import { ICreateBook } from "../types/book.type";
import { Request, Response } from "express";
import { IBookService } from "../services/book.service.inter";

export class BookController {
  constructor(private bookService: IBookService) {}

  public createBook = async (req: Request, res: Response): Promise<void> => {
    const bookData: ICreateBook = req.body;

    try {
      const book = await this.bookService.create(bookData);

      res.status(201).json({
        message: `Tạo ${bookData.bookName}`,
        data: {
          book,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  public getBookById = async (req: Request, res: Response) => {
    const bookId = parseInt(req.params.bookId as string);
    console.log(bookId);
    try {
      const book = await this.bookService.getBookById(bookId);

      res.status(200).json({
        message: `Tim thanh cong: ${book.bookName}`,
        data: {
          book,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  public disableBook = async (req: Request, res: Response) => {
    const bookId = parseInt(req.params.bookId as string);

    try {
      await this.bookService.disableBook(bookId);
      res.status(204).send();
    } catch (error) {
      console.log(error);
    }
  };

  public getAllBook = async (req: Request, res: Response) => {
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;

    const result = await this.bookService.getAllBooks({
      limit,
      page,
    });

    res.status(200).json({
      message: "Lấy danh sách danh mục thành công",
      data: result.books,
      meta: {
        page: result.page,
        limit: result.limit,
        totalCount: result.totalCount,
        totalPages: Math.ceil(result.totalCount / result.limit),
      },
    });
  };
}
