import { IBookResponseAdmin, ICreateBook, PaginationParams, PaginationResult } from '../types/book.type';

export interface IBookRepository {
    create (bookData: ICreateBook): Promise<IBookResponseAdmin>;

    getBookById(bookId: number): Promise<IBookResponseAdmin | null>;

    remove(bookId: number): Promise<void>;

    getAllBooks(params: { take: number, skip: number}): Promise<IBookResponseAdmin[]>;

    countAllBooks(): Promise<number>;
}