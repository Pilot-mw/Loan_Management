import { Router } from 'express';
import { AuthController } from './auth.controller';
import { authenticate } from '../../middleware/auth';
import { validateBody } from '../../middleware/validate';
import { loginSchema, forgotPasswordSchema, resetPasswordSchema, changePasswordSchema } from './auth.validation';

export const authRoutes = Router();

authRoutes.post('/login', validateBody(loginSchema), AuthController.login);
authRoutes.post('/refresh', AuthController.refresh);
authRoutes.post('/logout', authenticate, AuthController.logout);
authRoutes.post('/forgot-password', validateBody(forgotPasswordSchema), AuthController.forgotPassword);
authRoutes.post('/reset-password', validateBody(resetPasswordSchema), AuthController.resetPassword);
authRoutes.post('/change-password', authenticate, validateBody(changePasswordSchema), AuthController.changePassword);
authRoutes.get('/me', authenticate, AuthController.me);
