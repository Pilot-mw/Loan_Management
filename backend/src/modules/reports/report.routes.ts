import { Router } from 'express';
import { ReportController } from './report.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const reportRoutes = Router();

reportRoutes.use(authenticate);
reportRoutes.get('/portfolio', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'ACCOUNTANT'), ReportController.portfolio);
reportRoutes.get('/collections', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'ACCOUNTANT'), ReportController.collections);
reportRoutes.get('/branch-performance', authorize('SUPER_ADMIN'), ReportController.branchPerformance);
reportRoutes.get('/dashboard', ReportController.dashboard);
reportRoutes.get('/customer-growth', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), ReportController.customerGrowth);
reportRoutes.get('/monthly-disbursement', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), ReportController.monthlyDisbursement);
