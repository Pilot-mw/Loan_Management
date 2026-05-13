import { Router } from 'express';
import { NotificationController } from './notification.controller';
import { authenticate } from '../../middleware/auth';

export const notificationRoutes = Router();

notificationRoutes.use(authenticate);
notificationRoutes.get('/', NotificationController.getAll);
notificationRoutes.put('/:id/read', NotificationController.markRead);
notificationRoutes.put('/read-all', NotificationController.markAllRead);
notificationRoutes.get('/unread-count', NotificationController.getUnreadCount);
