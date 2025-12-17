import { Decimal } from "@prisma/client/runtime/index-browser";

export interface ICreateBook {
    bookName: string;
    price: Decimal;
    description: string;
    categoryId: number;
}

export interface IBookResponseAdmin {
    bookId: number;
    bookName: string;
    price: Decimal;
    description: string;
    isActive: boolean;

    categoryId: number;
}

export interface PaginationParams {
    page: number,
    limit: number,
}

export interface PaginationResult {
    books: IBookResponseAdmin[],
    page: number,
    limit: number,
    totalCount: number,
    totalPages: number,
}