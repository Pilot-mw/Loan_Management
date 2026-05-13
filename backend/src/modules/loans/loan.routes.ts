import { Router } from 'express';
import { LoanController } from './loan.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const loanRoutes = Router();

loanRoutes.use(authenticate);

loanRoutes.get('/products', LoanController.getProducts);
loanRoutes.post('/products', authorize('SUPER_ADMIN'), LoanController.createProduct);
loanRoutes.put('/products/:id', authorize('SUPER_ADMIN'), LoanController.updateProduct);

loanRoutes.post('/apply', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'CUSTOMER'), LoanController.apply);
loanRoutes.get('/applications', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), LoanController.getAllApplications);
loanRoutes.get('/applications/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'), LoanController.getApplicationById);
loanRoutes.put('/applications/:id/review', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), LoanController.reviewApplication);
loanRoutes.post('/applications/:id/approve', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), LoanController.approve);

loanRoutes.get('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'ACCOUNTANT'), LoanController.getAll);
loanRoutes.get('/:id', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'ACCOUNTANT'), LoanController.getById);
loanRoutes.get('/:id/schedule', LoanController.getSchedule);
