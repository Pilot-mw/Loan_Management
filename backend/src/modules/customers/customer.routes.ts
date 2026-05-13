import { Router } from 'express';
import { CustomerController } from './customer.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const customerRoutes = Router();

customerRoutes.use(authenticate);
customerRoutes.get('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), CustomerController.getAll);
customerRoutes.get('/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'ACCOUNTANT'), CustomerController.getById);
customerRoutes.post('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), CustomerController.create);
customerRoutes.put('/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), CustomerController.update);
customerRoutes.post('/:id/addresses', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), CustomerController.addAddress);
customerRoutes.post('/:id/guarantors', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), CustomerController.addGuarantor);
customerRoutes.put('/:id/verify-kyc', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), CustomerController.verifyKyc);
