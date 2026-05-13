import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

function generateCustomerNo(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `CUST-${year}-${rand}`;
}

export class CustomerController {
  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { search, branchId, page = '1', limit = '20' } = req.query;
      const where: any = {};
      if (req.user?.role !== 'SUPER_ADMIN' && req.user?.branchId) where.branchId = req.user.branchId;
      if (branchId) where.branchId = branchId;
      if (search) {
        where.OR = [
          { firstName: { contains: search as string, mode: 'insensitive' } },
          { lastName: { contains: search as string, mode: 'insensitive' } },
          { phone: { contains: search as string } },
          { nationalId: { contains: search as string } },
          { customerNo: { contains: search as string } },
        ];
      }

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [customers, total] = await Promise.all([
        prisma.customer.findMany({
          where,
          skip,
          take: parseInt(limit as string),
          include: { branch: true, createdBy: { select: { firstName: true, lastName: true } } },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.customer.count({ where }),
      ]);

      res.json({ success: true, data: customers, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const customer = await prisma.customer.findUnique({
        where: { id: req.params.id },
        include: { addresses: true, documents: true, guarantors: true, branch: true, loans: true },
      });
      if (!customer) throw new AppError('Customer not found', 404);
      res.json({ success: true, data: customer });
    } catch (error) { next(error); }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { firstName, lastName, email, phone, dateOfBirth, gender, nationalId, nationality,
        maritalStatus, employmentStatus, employer, employmentYears, businessName, businessType,
        annualIncome, branchId } = req.body;

      const existing = await prisma.customer.findUnique({ where: { nationalId } });
      if (existing) throw new AppError('Customer with this National ID already exists', 400);

      const customer = await prisma.customer.create({
        data: {
          customerNo: generateCustomerNo(),
          firstName, lastName, email, phone, dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
          gender, nationalId, nationality, maritalStatus, employmentStatus, employer, employmentYears,
          businessName, businessType, annualIncome, branchId, createdById: req.user!.id,
        },
      });

      res.status(201).json({ success: true, data: customer });
    } catch (error) { next(error); }
  }

  static async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const customer = await prisma.customer.update({
        where: { id: req.params.id },
        data: req.body,
      });
      res.json({ success: true, data: customer });
    } catch (error) { next(error); }
  }

  static async addAddress(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { type, address, city, district, region, isPrimary } = req.body;
      const addr = await prisma.customerAddress.create({
        data: { customerId: req.params.id, type, address, city, district, region, isPrimary },
      });
      res.status(201).json({ success: true, data: addr });
    } catch (error) { next(error); }
  }

  static async addGuarantor(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const guarantor = await prisma.guarantor.create({
        data: { customerId: req.params.id, ...req.body },
      });
      res.status(201).json({ success: true, data: guarantor });
    } catch (error) { next(error); }
  }

  static async verifyKyc(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const customer = await prisma.customer.update({
        where: { id: req.params.id },
        data: { isKycVerified: true },
      });
      res.json({ success: true, data: customer });
    } catch (error) { next(error); }
  }
}
