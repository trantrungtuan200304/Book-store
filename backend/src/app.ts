import express from 'express';
import cors from 'cors';

import { AuthRouter } from './routes/auth.routes';
import { UserRepo } from './repositories/user.repo';
import { AuthService } from './services/auth.service';

import { CateogryRepository } from './repositories/category.repo';
import { CategoryService } from './services/category.service';
import { CategoryRouter } from './routes/category.routes';

import { BookRepository } from './repositories/book.repo';
import { BookService } from './services/book.service';
import { BookRouter } from './routes/book.routes';

import { prisma } from './lib/prisma';

const customerRepository = new UserRepo(prisma);

const authService = new AuthService(customerRepository);

const categoryRepo = new CateogryRepository(prisma);

const categoryService = new CategoryService(categoryRepo);

const bookRepo = new BookRepository(prisma);

const bookService = new BookService(bookRepo, categoryRepo);

const app = express();

app.use(express.json());

app.use(cors());

app.use('/api/auth', AuthRouter(authService));

app.use('/api/admin/categories', CategoryRouter(categoryService));

app.use('/api/admin/books', BookRouter(bookService));

export default app;