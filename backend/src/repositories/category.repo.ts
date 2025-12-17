import { IPublicCategory } from "../types/category.type";

import {
  Category as PrismaCategory,
  PrismaClient,
} from "../../generated/prisma/client";

import { ICategoryRepository } from "./category.repo.inter";

export class CateogryRepository implements ICategoryRepository {
  constructor(private prisma: PrismaClient) {}

  private toPublicCategory(category: PrismaCategory): IPublicCategory {

    return {
      categoryId: category.categoryId,
      categoryName: category.categoryName.trim(),
      isActive: category.isActive,
    };
  }

  private async findCategoryById(categoryId: number): Promise<PrismaCategory | null> {
    const foundedCategory = await this.prisma.category.findUnique({
        where: {
            categoryId: categoryId,
        },
    });

    return foundedCategory;
  }

  async create(categoryName: string): Promise<IPublicCategory> {
    const createdCategory = await this.prisma.category.create({
      data: {
        categoryName: categoryName,
      },
    });

    return this.toPublicCategory(createdCategory);
  }

  async getAllCategories(params: { skip: number, take: number}): Promise<IPublicCategory[]> {
    const categories = await this.prisma.category.findMany({
      skip: params.skip,
      take: params.take,
    });

    const publicCategories: IPublicCategory[] = categories.map(
      (category) => this.toPublicCategory(category)
    )

    return publicCategories;
  }

  async countAllCategories(): Promise<number> {
    return this.prisma.category.count();
  }

  async getCategoryById(categoryId: number): Promise<IPublicCategory | null> {
    
    const foundedCategory = await this.findCategoryById(categoryId);

    if (!foundedCategory) return null;

    return this.toPublicCategory(foundedCategory);
  }

  async isCategoryExist(categoryName: string): Promise<boolean> {
    const foundedCategory = await this.prisma.category.findFirst({
      where: {
        categoryName: categoryName,
      },
      select: {
        categoryId: true,
      },
    });

    if (!foundedCategory) return false;
    return true;
  }

  async updateCategoryDetails(categoryInput: IPublicCategory): Promise<IPublicCategory | null> {
    const foundedCategory = await this.findCategoryById(categoryInput.categoryId);

    if (!foundedCategory) return null;

    const updatedCategory = await this.prisma.category.update({
        data: {
            categoryName: categoryInput.categoryName,
        },
        where: {
            categoryId: foundedCategory.categoryId,
        },
    });

    return this.toPublicCategory(updatedCategory);
  }

  async remove(categoryId: number): Promise<void> {
    await this.prisma.category.update({
      data: {
        isActive: false,
      },
      where: {
        categoryId: categoryId,
      }
    })
  }
}
