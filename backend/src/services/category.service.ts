import { IPublicCategory, PaginationParams, PaginationResult } from '../types/category.type';

import { ICategoryRepository } from '../repositories/category.repo.inter';

import { ICategoryService } from './category.service.inter';


export class CategoryService implements ICategoryService {
    constructor(private CategoryRepo: ICategoryRepository) {}

    async createCategory(categoryName: string): Promise<IPublicCategory> {
        const trimmedCategoryName = categoryName.trim();
        const isCategoryExist = await this.CategoryRepo.isCategoryExist(categoryName);

        if (isCategoryExist) {
            throw new Error('Tên danh mục đã tồn tại.');
        }

        return this.CategoryRepo.create(trimmedCategoryName);
    }

    async getAllCategories(params: PaginationParams): Promise<PaginationResult> {
        const page = Math.max(params.page, 1);
        const limit = Math.min(Math.max(params.limit, 1), 100);
        const offset = (page - 1) * limit;

        const categories = await this.CategoryRepo.getAllCategories({
            skip: offset,
            take: limit,
        })

        const totalCount = await this.CategoryRepo.countAllCategories();

        return {
            categories,
            page: page,
            limit: limit,
            totalCount,
            totalPages: Math.ceil(totalCount / limit),
        };
    }
    
    async getCategoryById(categoryId: number): Promise<IPublicCategory | null> {
        return this.CategoryRepo.getCategoryById(categoryId);
    }

    async disableCategory(categoryId: number): Promise<void> {
        const foundedCategory = this.CategoryRepo.getCategoryById(categoryId);
        
        if(!foundedCategory) {
            throw new Error("Không tìm thấy Thể loại sách");
        }

        return this.CategoryRepo.remove(categoryId);
    }
}