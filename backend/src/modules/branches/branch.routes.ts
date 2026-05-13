import { Router } from 'express';
import { BranchController } from './branch.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const branchRoutes = Router();

branchRoutes.use(authenticate);
branchRoutes.get('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), BranchController.getAll);
branchRoutes.get('/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), BranchController.getById);
branchRoutes.post('/', authorize('SUPER_ADMIN'), BranchController.create);
branchRoutes.put('/:id', authorize('SUPER_ADMIN'), BranchController.update);
branchRoutes.delete('/:id', authorize('SUPER_ADMIN'), BranchController.delete);
