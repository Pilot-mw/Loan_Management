import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

function generatePaymentNo(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `PAY-${year}-${rand}`;
}

export class PaymentController {
  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { loanId, amount, method, reference, notes } = req.body;

      const loan = await prisma.loan.findUnique({
        where: { id: loanId },
        include: { schedules: { where: { isPaid: false }, orderBy: { dueDate: 'asc' } } },
      });
      if (!loan) throw new AppError('Loan not found', 404);

      let remaining = Number(amount);
      let principalPaid = 0;
      let interestPaid = 0;

      for (const schedule of loan.schedules) {
        if (remaining <= 0) break;
        const scheduleAmount = Number(schedule.amount);
        const paid = Math.min(remaining, scheduleAmount);
        remaining -= paid;

        const principalPortion = (paid * Number(schedule.principal)) / scheduleAmount;
        const interestPortion = (paid * Number(schedule.interest)) / scheduleAmount;
        principalPaid += principalPortion;
        interestPaid += interestPortion;

        await prisma.loanSchedule.update({
          where: { id: schedule.id },
          data: { isPaid: paid >= scheduleAmount, paidAt: paid >= scheduleAmount ? new Date() : undefined, paidAmount: paid },
        });
      }

      const payment = await prisma.payment.create({
        data: {
          paymentNo: generatePaymentNo(),
          loanId,
          amount,
          principal: Math.round(principalPaid * 100) / 100,
          interest: Math.round(interestPaid * 100) / 100,
          method,
          reference,
          receivedById: req.user!.id,
          notes,
        },
      });

      const totalPaid = Number(loan.paidAmount) + Number(amount);
      const newBalance = Math.max(0, Number(loan.balance) - principalPaid);

      await prisma.loan.update({
        where: { id: loanId },
        data: {
          paidAmount: totalPaid,
          balance: newBalance,
          status: newBalance <= 0 ? 'CLOSED' : 'ACTIVE',
          closedAt: newBalance <= 0 ? new Date() : undefined,
        },
      });

      await prisma.transaction.create({
        data: {
          loanId,
          type: 'PAYMENT',
          amount,
          reference: payment.paymentNo,
          notes: `Payment received via ${method}`,
        },
      });

      res.status(201).json({ success: true, data: payment });
    } catch (error) { next(error); }
  }

  static async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { loanId, page = '1', limit = '20' } = req.query;
      const where: any = {};
      if (loanId) where.loanId = loanId;

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const [data, total] = await Promise.all([
        prisma.payment.findMany({
          where, skip, take: parseInt(limit as string),
          include: { loan: { include: { customer: true } }, receivedBy: { select: { firstName: true, lastName: true } } },
          orderBy: { receivedAt: 'desc' },
        }),
        prisma.payment.count({ where }),
      ]);

      res.json({ success: true, data, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
    } catch (error) { next(error); }
  }

  static async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const payment = await prisma.payment.findUnique({
        where: { id: req.params.id },
        include: { loan: { include: { customer: true } }, receivedBy: { select: { firstName: true, lastName: true } } },
      });
      if (!payment) throw new AppError('Payment not found', 404);
      res.json({ success: true, data: payment });
    } catch (error) { next(error); }
  }

  static async getSummary(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const [totalPayments, todayPayments, pendingCount] = await Promise.all([
        prisma.payment.aggregate({ _sum: { amount: true } }),
        prisma.payment.aggregate({
          where: { receivedAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } },
          _sum: { amount: true },
          _count: true,
        }),
        prisma.loan.count({ where: { status: 'ACTIVE', balance: { gt: 0 } } }),
      ]);

      res.json({
        success: true,
        data: {
          totalPayments: totalPayments._sum.amount || 0,
          todayPayments: todayPayments._sum.amount || 0,
          todayCount: todayPayments._count,
          pendingCollections: pendingCount,
        },
      });
    } catch (error) { next(error); }
  }
}
