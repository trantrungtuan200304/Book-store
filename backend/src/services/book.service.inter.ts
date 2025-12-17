import { IBookResponseAdmin, ICreateBook, PaginationParams, PaginationResult } from '../types/book.type';

export interface IBookService {
    create(bookData: ICreateBook): Promise<IBookResponseAdmin>; 

    getBookById(bookId: number): Promise<IBookResponseAdmin>;

    disableBook(bookId: number): Promise<void>;

    getAllBooks(params: PaginationParams): Promise<PaginationResult>;

    
}