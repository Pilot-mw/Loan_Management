import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';

export class BranchController {
  static async getAll(_req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const branches = await prisma.branch.findMany({
        include: { _count: { select: { users: true, customers: true } } },
        orderBy: { branchName: 'asc' },
      });
      res.json({ success: true, data: branches });
    } catch (error) { next(error); }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const branch = await prisma.branch.findUnique({
        where: { id: req.params.id },
        include: { users: true, customers: { take: 10, orderBy: { createdAt: 'desc' } } },
      });
      if (!branch) throw new AppError('Branch not found', 404);
      res.json({ success: true, data: branch });
    } catch (error) { next(error); }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const branch = await prisma.branch.create({ data: req.body });
      res.status(201).json({ success: true, data: branch });
    } catch (error) { next(error); }
  }

  static async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const branch = await prisma.branch.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: branch });
    } catch (error) { next(error); }
  }

  static async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.branch.update({ where: { id: req.params.id }, data: { status: 'inactive' } });
      res.json({ success: true, message: 'Branch deactivated' });
    } catch (error) { next(error); }
  }
}
