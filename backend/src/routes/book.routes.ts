import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { IBookService } from '../services/book.service.inter';

export function BookRouter(bookService: IBookService) {
    const bookController = new BookController(bookService);

    const router = Router();
    
    router.post('/', bookController.createBook);

    router.get('/:bookId', bookController.getBookById);

    router.delete('/:bookId', bookController.disableBook);

    router.get('/', bookController.getAllBook);

    return router;
}