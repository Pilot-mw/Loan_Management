import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export class AuditController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { userId, action, entity, page = '1', limit = '50' } = req.query;
      const where: any = {};
      if (userId) where.userId = userId;
      if (action) where.action = action;
      if (entity) where.entity = entity;

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [data, total] = await Promise.all([
        prisma.auditLog.findMany({
          where, skip, take: parseInt(limit as string),
          include: { user: { select: { firstName: true, lastName: true, email: true } } },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.auditLog.count({ where }),
      ]);

      res.json({ success: true, data, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async getStats(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const [totalLogs, todayLogs, uniqueUsers] = await Promise.all([
        prisma.auditLog.count(),
        prisma.auditLog.count({ where: { createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } } }),
        prisma.auditLog.groupBy({ by: ['userId'], _count: true }),
      ]);
      res.json({ success: true, data: { totalLogs, todayLogs, uniqueUsers: uniqueUsers.length } });
    } catch (error) { next(error); }
  }
}
