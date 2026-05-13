import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';
import { LoanCalculator } from '../../utils/loanCalculator';
import { v4 as uuidv4 } from 'uuid';

function generateLoanNo(prefix: string = 'LN'): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${year}-${rand}`;
}

export class LoanController {
  static async getProducts(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const products = await prisma.loanProduct.findMany({ where: { isActive: true } });
      res.json({ success: true, data: products });
    } catch (error) { next(error); }
  }

  static async createProduct(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const product = await prisma.loanProduct.create({ data: req.body });
      res.status(201).json({ success: true, data: product });
    } catch (error) { next(error); }
  }

  static async updateProduct(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const product = await prisma.loanProduct.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: product });
    } catch (error) { next(error); }
  }

  static async apply(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { customerId, productId, amount, duration, purpose } = req.body;
      const product = await prisma.loanProduct.findUnique({ where: { id: productId } });
      if (!product) throw new AppError('Loan product not found', 404);
      if (!product.isActive) throw new AppError('Loan product is inactive', 400);

      const application = await prisma.loanApplication.create({
        data: {
          applicationNo: generateLoanNo('APP'),
          customerId, productId, amount, duration, purpose,
          assignedToId: req.user!.id,
        },
      });

      res.status(201).json({ success: true, data: application });
    } catch (error) { next(error); }
  }

  static async getAllApplications(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { status, page = '1', limit = '20' } = req.query;
      const where: any = {};
      if (status) where.status = status;
      if (req.user?.role === 'LOAN_OFFICER') where.assignedToId = req.user.id;
      if (req.user?.role === 'CUSTOMER') where.customer = { createdById: req.user.id };

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [data, total] = await Promise.all([
        prisma.loanApplication.findMany({
          where, skip, take: parseInt(limit as string),
          include: { customer: true, product: true, assignedTo: { select: { firstName: true, lastName: true } } },
          orderBy: { submittedAt: 'desc' },
        }),
        prisma.loanApplication.count({ where }),
      ]);

      res.json({ success: true, data, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async getApplicationById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const app = await prisma.loanApplication.findUnique({
        where: { id: req.params.id },
        include: { customer: { include: { addresses: true, guarantors: true, documents: true } }, product: true, assignedTo: { select: { firstName: true, lastName: true } }, documents: true },
      });
      if (!app) throw new AppError('Application not found', 404);
      res.json({ success: true, data: app });
    } catch (error) { next(error); }
  }

  static async reviewApplication(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { status, notes } = req.body;
      const app = await prisma.loanApplication.update({
        where: { id: req.params.id },
        data: { status, notes, reviewedById: req.user!.id, reviewedAt: new Date(), approvedById: status === 'APPROVED' ? req.user!.id : undefined, approvedAt: status === 'APPROVED' ? new Date() : undefined },
      });
      res.json({ success: true, data: app });
    } catch (error) { next(error); }
  }

  static async approve(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const application = await prisma.loanApplication.findUnique({
        where: { id: req.params.id },
        include: { product: true, customer: true },
      });
      if (!application) throw new AppError('Application not found', 404);
      if (!['APPROVED', 'REVIEW'].includes(application.status)) throw new AppError('Application must be in review or approved status', 400);

      const emi = LoanCalculator.calculateEMI(
        Number(application.amount),
        Number(application.product.interestRate),
        application.duration
      );

      const processingFeeAmount = Number(application.amount) * Number(application.product.processingFee) / 100;
      const totalPayable = LoanCalculator.calculateTotalPayable(emi, application.duration, processingFeeAmount);

      const loan = await prisma.loan.create({
        data: {
          loanNo: generateLoanNo(),
          applicationId: application.id,
          customerId: application.customerId,
          amount: application.amount,
          interestRate: application.product.interestRate,
          duration: application.duration,
          totalPayable,
          monthlyPayment: emi,
          processingFee: processingFeeAmount,
          balance: Number(application.amount),
          status: 'DISBURSED',
          disbursedAt: new Date(),
          disbursedById: req.user!.id,
        },
      });

      await prisma.loanApplication.update({
        where: { id: application.id },
        data: { status: 'DISBURSED', approvedById: req.user!.id, approvedAt: new Date() },
      });

      const schedule = LoanCalculator.generateAmortizationSchedule({
        amount: Number(application.amount),
        interestRate: Number(application.product.interestRate),
        duration: application.duration,
        durationUnit: 'MONTHS',
        repaymentFrequency: 'MONTHLY',
        processingFee: Number(application.product.processingFee),
      });

      await prisma.loanSchedule.createMany({
        data: schedule.map(s => ({
          loanId: loan.id,
          installment: s.installment,
          dueDate: s.dueDate,
          amount: s.amount,
          principal: s.principal,
          interest: s.interest,
          balance: s.balance,
        })),
      });

      await prisma.transaction.create({
        data: {
          loanId: loan.id,
          type: 'DISBURSEMENT',
          amount: application.amount,
          reference: loan.loanNo,
          notes: `Loan disbursed for ${application.customer.firstName} ${application.customer.lastName}`,
        },
      });

      res.status(201).json({ success: true, data: loan });
    } catch (error) { next(error); }
  }

  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { status, page = '1', limit = '20' } = req.query;
      const where: any = {};
      if (status) where.status = status;
      if (req.user?.role === 'CUSTOMER') where.customer = { createdById: req.user.id };
      if (req.user?.branchId) where.customer = { ...where.customer, branchId: req.user.branchId };

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [data, total] = await Promise.all([
        prisma.loan.findMany({
          where, skip, take: parseInt(limit as string),
          include: { customer: true, application: { include: { product: true } } },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.loan.count({ where }),
      ]);

      res.json({ success: true, data, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const loan = await prisma.loan.findUnique({
        where: { id: req.params.id },
        include: { customer: true, application: { include: { product: true } }, schedules: { orderBy: { installment: 'asc' } }, payments: { orderBy: { receivedAt: 'desc' } } },
      });
      if (!loan) throw new AppError('Loan not found', 404);
      res.json({ success: true, data: loan });
    } catch (error) { next(error); }
  }

  static async getSchedule(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const schedules = await prisma.loanSchedule.findMany({
        where: { loanId: req.params.id },
        orderBy: { installment: 'asc' },
      });
      res.json({ success: true, data: schedules });
    } catch (error) { next(error); }
  }
}
