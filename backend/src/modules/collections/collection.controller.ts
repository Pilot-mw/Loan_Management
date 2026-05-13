import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';

export class CollectionController {
  static async getOverdueLoans(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { stage, page = '1', limit = '20' } = req.query;
      const where: any = { isOverdue: true };
      if (stage) where.recoveryStage = stage;

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [data, total] = await Promise.all([
        prisma.loan.findMany({
          where, skip, take: parseInt(limit as string),
          include: { customer: true, payments: { orderBy: { receivedAt: 'desc' }, take: 1 } },
          orderBy: { overdueDays: 'desc' },
        }),
        prisma.loan.count({ where }),
      ]);

      res.json({ success: true, data, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async assignCollector(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { loanId, collectorId } = req.body;
      await prisma.collection.create({
        data: { loanId, collectorId, amount: 0, status: 'PENDING' },
      });
      res.json({ success: true, message: 'Collector assigned' });
    } catch (error) { next(error); }
  }

  static async recordCollection(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { loanId, amount, notes } = req.body;
      const collection = await prisma.collection.create({
        data: { loanId, collectorId: req.user!.id, amount, notes, status: 'COMPLETED', collectedAt: new Date() },
      });
      res.status(201).json({ success: true, data: collection });
    } catch (error) { next(error); }
  }

  static async getCollections(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const where: any = {};
      if (req.user?.role === 'COLLECTOR') where.collectorId = req.user.id;

      const data = await prisma.collection.findMany({
        where,
        include: { loan: { include: { customer: true } }, collector: { select: { firstName: true, lastName: true } } },
        orderBy: { createdAt: 'desc' },
        take: 50,
      });

      res.json({ success: true, data });
    } catch (error) { next(error); }
  }
}
