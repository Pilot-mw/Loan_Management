import { Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';

export class UserController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { role, branchId, page = '1', limit = '20' } = req.query;
      const where: any = {};
      if (role) where.role = role;
      if (branchId) where.branchId = branchId;
      if (req.user?.role !== 'SUPER_ADMIN') where.branchId = req.user?.branchId;

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [users, total] = await Promise.all([
        prisma.user.findMany({
          where,
          skip,
          take: parseInt(limit as string),
          select: { id: true, email: true, firstName: true, lastName: true, role: true, isActive: true, branchId: true, lastLoginAt: true, createdAt: true },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.user.count({ where }),
      ]);

      res.json({ success: true, data: users, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.params.id },
        select: { id: true, email: true, phone: true, firstName: true, lastName: true, role: true, isActive: true, branchId: true, branch: true, lastLoginAt: true, createdAt: true },
      });
      if (!user) throw new AppError('User not found', 404);
      res.json({ success: true, data: user });
    } catch (error) { next(error); }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { email, password, firstName, lastName, phone, role, branchId } = req.body;
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) throw new AppError('Email already exists', 400);

      const hashedPassword = await bcrypt.hash(password, 12);
      const user = await prisma.user.create({
        data: { email, password: hashedPassword, firstName, lastName, phone, role, branchId },
        select: { id: true, email: true, firstName: true, lastName: true, role: true, branchId: true, createdAt: true },
      });

      res.status(201).json({ success: true, data: user });
    } catch (error) { next(error); }
  }

  static async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { firstName, lastName, phone, isActive, branchId } = req.body;
      const user = await prisma.user.update({
        where: { id: req.params.id },
        data: { firstName, lastName, phone, isActive, branchId },
        select: { id: true, email: true, firstName: true, lastName: true, role: true, isActive: true, branchId: true },
      });
      res.json({ success: true, data: user });
    } catch (error) { next(error); }
  }

  static async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await prisma.user.update({ where: { id: req.params.id }, data: { isActive: false } });
      res.json({ success: true, message: 'User deactivated' });
    } catch (error) { next(error); }
  }
}
