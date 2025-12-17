import { Router } from 'express';
import { ICategoryService } from '../services/category.service.inter';
import { CategoryController } from '../controllers/category.controller';

export function CategoryRouter(categoryService: ICategoryService) {
    const router = Router();

    const categoryController = new CategoryController(categoryService);

    router.get('/', categoryController.getAllCategories);

    router.post('/', categoryController.createCategory);

    router.get('/:categoryId', categoryController.getCategoryById);

    router.delete('/:categoryId', categoryController.disableCategory);

    return router;
}