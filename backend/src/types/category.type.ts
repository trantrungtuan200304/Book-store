export interface IPublicCategory {
    categoryId: number;
    categoryName: string;
    isActive: boolean;
}

export interface PaginationParams {
    page: number;
    limit: number;
}

export interface PaginationResult {
    categories: IPublicCategory[];
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
}