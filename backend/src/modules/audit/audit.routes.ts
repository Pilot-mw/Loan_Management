import { Router } from 'express';
import { AuditController } from './audit.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const auditRoutes = Router();

auditRoutes.use(authenticate);
auditRoutes.get('/', authorize('SUPER_ADMIN'), AuditController.getAll);
auditRoutes.get('/stats', authorize('SUPER_ADMIN'), AuditController.getStats);
