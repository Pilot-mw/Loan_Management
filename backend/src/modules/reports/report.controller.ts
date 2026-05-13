import { Response, NextFunction } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export class ReportController {
  static async portfolio(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const [totalLoans, activeLoans, disbursedAmount, outstandingBalance, overdueLoans] = await Promise.all([
        prisma.loan.count(),
        prisma.loan.count({ where: { status: 'ACTIVE' } }),
        prisma.loan.aggregate({ _sum: { amount: true }, where: { status: { in: ['ACTIVE', 'DISBURSED', 'CLOSED'] } } }),
        prisma.loan.aggregate({ _sum: { balance: true }, where: { status: 'ACTIVE' } }),
        prisma.loan.count({ where: { isOverdue: true } }),
      ]);

      res.json({
        success: true,
        data: {
          totalLoans,
          activeLoans,
          totalDisbursed: disbursedAmount._sum.amount || 0,
          outstandingBalance: outstandingBalance._sum.balance || 0,
          overdueLoans,
          portfolioAtRisk: activeLoans > 0 ? (overdueLoans / activeLoans) * 100 : 0,
        },
      });
    } catch (error) { next(error); }
  }

  static async collections(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const [totalCollected, monthlyData] = await Promise.all([
        prisma.payment.aggregate({ _sum: { amount: true } }),
        prisma.$queryRaw`
          SELECT DATE_TRUNC('month', "receivedAt") as month, 
                 SUM("amount") as amount, 
                 COUNT(*) as count
          FROM payments 
          WHERE "receivedAt" >= NOW() - INTERVAL '12 months'
          GROUP BY month ORDER BY month DESC
        `,
      ]);

      res.json({ success: true, data: { totalCollected: totalCollected._sum.amount || 0, monthlyData } });
    } catch (error) { next(error); }
  }

  static async branchPerformance(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const data = await prisma.branch.findMany({
        include: {
          _count: { select: { customers: true, users: true } },
          customers: {
            include: {
              loans: { select: { amount: true, balance: true, status: true } },
            },
          },
        },
      });
      res.json({ success: true, data });
    } catch (error) { next(error); }
  }

  static async dashboard(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const branchFilter = req.user?.branchId ? { branchId: req.user.branchId } : {};

      const [
        totalCustomers,
        totalLoans,
        activeLoans,
        overdueLoans,
        totalPayments,
        pendingApplications,
        recentLoans,
        recentPayments,
      ] = await Promise.all([
        prisma.customer.count({ where: branchFilter }),
        prisma.loan.count(),
        prisma.loan.count({ where: { status: 'ACTIVE' } }),
        prisma.loan.count({ where: { isOverdue: true } }),
        prisma.payment.aggregate({ _sum: { amount: true } }),
        prisma.loanApplication.count({ where: { status: 'PENDING' } }),
        prisma.loan.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: { customer: { select: { firstName: true, lastName: true } } },
        }),
        prisma.payment.findMany({
          take: 5,
          orderBy: { receivedAt: 'desc' },
          include: { loan: { include: { customer: { select: { firstName: true, lastName: true } } } } },
        }),
      ]);

      res.json({
        success: true,
        data: {
          stats: {
            totalCustomers,
            totalLoans,
            activeLoans,
            overdueLoans,
            totalPayments: totalPayments._sum.amount || 0,
            pendingApplications,
            recoveryRate: activeLoans > 0 ? ((activeLoans - overdueLoans) / activeLoans) * 100 : 100,
          },
          recentLoans,
          recentPayments,
        },
      });
    } catch (error) { next(error); }
  }

  static async customerGrowth(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const data = await prisma.$queryRaw`
        SELECT DATE_TRUNC('month', "createdAt") as month, 
               COUNT(*) as count
        FROM customers 
        WHERE "createdAt" >= NOW() - INTERVAL '12 months'
        GROUP BY month ORDER BY month ASC
      `;
      res.json({ success: true, data });
    } catch (error) { next(error); }
  }

  static async monthlyDisbursement(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const data = await prisma.$queryRaw`
        SELECT DATE_TRUNC('month', "disbursedAt") as month, 
               SUM("amount") as amount, 
               COUNT(*) as count
        FROM loans 
        WHERE "disbursedAt" >= NOW() - INTERVAL '12 months'
        GROUP BY month ORDER BY month ASC
      `;
      res.json({ success: true, data });
    } catch (error) { next(error); }
  }
}
