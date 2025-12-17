import { IPublicCategory, PaginationParams, PaginationResult } from '../types/category.type';


export interface ICategoryService {
    createCategory(categoryName: string): Promise<IPublicCategory>;

    getAllCategories(params: PaginationParams): Promise<PaginationResult>;

    getCategoryById(categoryId: number): Promise<IPublicCategory | null>;

    disableCategory(categoryId: number): Promise<void>;
}