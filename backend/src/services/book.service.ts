import { IBookService } from './book.service.inter';
import { IBookResponseAdmin, ICreateBook, PaginationParams, PaginationResult } from '../types/book.type';
import { IBookRepository } from '../repositories/book.repo.inter';
import { ICategoryRepository } from '../repositories/category.repo.inter';

export class BookService implements IBookService {
    constructor(private bookRepo: IBookRepository, private categoryRepo: ICategoryRepository) {}

    async create(bookData: ICreateBook): Promise<IBookResponseAdmin> {
        const { bookName, description, price, categoryId } = bookData;
        if (!bookName || !description || !price || !categoryId) {
            throw new Error("Nhập đầy đủ dữ liệu");
        }

        const category = await this.categoryRepo.getCategoryById(bookData.categoryId);

        if (!category) {
            throw new Error("Không tồn tại thư mục");
        }

        const book = await this.bookRepo.create(bookData);

        return book;
    }

    async getBookById(bookId: number): Promise<IBookResponseAdmin> {
        if (!bookId) {
            throw new Error("Nhap book Id");
        }

        const book = await this.bookRepo.getBookById(bookId);

        if (!book) {
            throw new Error("Khong co book dua tren Id");
        }

        return book;
    }

    async disableBook(bookId: number): Promise<void> {
        if (!bookId) {
            throw new Error("Nhap book Id");
        }

        await this.bookRepo.remove(bookId);
    }
    
    async getAllBooks(params: PaginationParams): Promise<PaginationResult> {
        const page = Math.max(params.page, 1);
        const limit = Math.min(Math.max(params.limit, 1), 200);
        const offset = (page - 1) * limit;

        const books = await this.bookRepo.getAllBooks({
            take: limit,
            skip: offset,
        })

        const totalBooks = await this.bookRepo.countAllBooks();

        return {
            books,
            limit: limit,
            page: page,
            totalCount: totalBooks,
            totalPages: Math.ceil(totalBooks / limit),
        }
    }
}