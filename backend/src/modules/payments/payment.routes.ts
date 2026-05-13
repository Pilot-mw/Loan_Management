import { Router } from 'express';
import { PaymentController } from './payment.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const paymentRoutes = Router();

paymentRoutes.use(authenticate);
paymentRoutes.post('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'COLLECTOR'), PaymentController.create);
paymentRoutes.get('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'ACCOUNTANT'), PaymentController.getAll);
paymentRoutes.get('/summary', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'ACCOUNTANT'), PaymentController.getSummary);
paymentRoutes.get('/:id', PaymentController.getById);
