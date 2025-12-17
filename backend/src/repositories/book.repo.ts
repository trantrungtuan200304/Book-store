import { IBookResponseAdmin, ICreateBook } from '../types/book.type';
import { IBookRepository } from './book.repo.inter';
import { PrismaClient } from '../../generated/prisma/client';

export class BookRepository implements IBookRepository {
    constructor(private prisma: PrismaClient) {}

    async create(bookData: ICreateBook): Promise<IBookResponseAdmin> {

        const book = await this.prisma.book.create({
            data: {
                bookName: bookData.bookName,
                description: bookData.description,
                categoryId: bookData.categoryId,
                price: bookData.price
            }
        })
        
        return book;
    }

    async getBookById(bookId: number): Promise<IBookResponseAdmin | null> {
        const book = await this.prisma.book.findUnique({
            where: {
                bookId: bookId,
            }
        })

        if (!book) return null;

        return book;
    }

    async remove(bookId: number): Promise<void> {
        await this.prisma.book.update({
            data: {
                isActive: false
            },
            where: {
                bookId: bookId,
            },
        })
    }

    async getAllBooks(params: { take: number; skip: number; }): Promise<IBookResponseAdmin[]> {
        const books = await this.prisma.book.findMany({
            skip: params.skip,
            take: params.take,
        })

        return books;
    }

    async countAllBooks(): Promise<number> {
        return await this.prisma.book.count();
    }
}