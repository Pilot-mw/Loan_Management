import { Router } from 'express';
import { CollectionController } from './collection.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const collectionRoutes = Router();

collectionRoutes.use(authenticate);
collectionRoutes.get('/overdue', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'COLLECTOR'), CollectionController.getOverdueLoans);
collectionRoutes.post('/assign', authorize('SUPER_ADMIN', 'BRANCH_MANAGER'), CollectionController.assignCollector);
collectionRoutes.post('/record', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'COLLECTOR'), CollectionController.recordCollection);
collectionRoutes.get('/', authorize('SUPER_ADMIN', 'BRANCH_MANAGER', 'COLLECTOR'), CollectionController.getCollections);
