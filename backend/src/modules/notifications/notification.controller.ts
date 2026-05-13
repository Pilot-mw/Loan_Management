import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export class NotificationController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const notifications = await prisma.notification.findMany({
        where: { userId: req.user!.id },
        orderBy: { sentAt: 'desc' },
        take: 50,
      });
      res.json({ success: true, data: notifications });
    } catch (error) { next(error); }
  }

  static async markRead(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.notification.updateMany({
        where: { id: req.params.id, userId: req.user!.id },
        data: { isRead: true, readAt: new Date() },
      });
      res.json({ success: true, message: 'Marked as read' });
    } catch (error) { next(error); }
  }

  static async markAllRead(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.notification.updateMany({
        where: { userId: req.user!.id, isRead: false },
        data: { isRead: true, readAt: new Date() },
      });
      res.json({ success: true, message: 'All marked as read' });
    } catch (error) { next(error); }
  }

  static async getUnreadCount(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const count = await prisma.notification.count({
        where: { userId: req.user!.id, isRead: false },
      });
      res.json({ success: true, data: { count } });
    } catch (error) { next(error); }
  }
}
