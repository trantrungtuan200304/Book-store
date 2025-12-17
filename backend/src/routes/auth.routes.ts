import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { IAuthService } from '../services/auth.service.inter';

export function AuthRouter(authService: IAuthService): Router {
    const router = Router();

    const authController = new AuthController(authService);

    router.post('/register', authController.register);

    router.post('/login', authController.login);

    return router;
}
