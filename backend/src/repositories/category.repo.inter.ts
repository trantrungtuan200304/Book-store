import { IPublicCategory } from '../types/category.type';

export interface ICategoryRepository {
    create (categoryName: string): Promise<IPublicCategory>;

    getCategoryById (categoryId: number): Promise<IPublicCategory | null>;

    updateCategoryDetails (categoryInput: IPublicCategory): Promise<IPublicCategory | null>;
    
    remove (categoryId: number): Promise<void>;

    isCategoryExist(categoryName: string): Promise<boolean>;

    getAllCategories(params: { skip: number, take: number}): Promise<IPublicCategory[]>;

    countAllCategories(): Promise<number>;
}