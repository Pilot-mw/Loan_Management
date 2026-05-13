import { Router } from 'express';
import { UserController } from './user.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const userRoutes = Router();

userRoutes.use(authenticate);
userRoutes.get('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), UserController.getAll);
userRoutes.get('/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), UserController.getById);
userRoutes.post('/', authorize('SUPER_ADMIN'), UserController.create);
userRoutes.put('/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), UserController.update);
userRoutes.delete('/:id', authorize('SUPER_ADMIN'), UserController.delete);
