'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard, DollarSign, FileText, Clock, TrendingUp,
  RefreshCw, Wallet, CalendarDays,
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { loanApi, paymentApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function CustomerDashboard() {
  const { user } = useAuthStore();
  const [loans, setLoans] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [loanRes, payRes] = await Promise.all([
        loanApi.getAll(),
        paymentApi.getAll(),
      ]);
      setLoans(loanRes.data.data);
      setPayments(payRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = loans.reduce((sum: number, l: any) => sum + Number(l.balance), 0);
  const activeLoans = loans.filter((l: any) => l.status === 'ACTIVE').length;
  const totalBorrowed = loans.reduce((sum: number, l: any) => sum + Number(l.amount), 0);
  const totalPaid = payments.reduce((sum: number, p: any) => sum + Number(p.amount), 0);

  const stats = [
    { label: 'Active Loans', value: activeLoans, icon: CreditCard, color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Balance', value: formatCurrency(totalBalance), icon: Wallet, color: 'from-primary-500 to-indigo-500' },
    { label: 'Total Borrowed', value: formatCurrency(totalBorrowed), icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
    { label: 'Total Paid', value: formatCurrency(totalPaid), icon: DollarSign, color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'CUSTOMER'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Customer Dashboard</h1>
              <p className="text-surface-400 text-sm mt-1">Track your loans and payments</p>
            </div>
            <Button variant="gradient" size="sm">
              <FileText className="w-4 h-4 mr-2" /> Apply for Loan
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="kpi-card"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-400 mb-1">{stat.label}</p>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">My Loans</h3>
              <div className="space-y-3">
                {loans.map((loan: any) => (
                  <div key={loan.id} className="p-4 rounded-xl bg-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white">{loan.loanNo}</span>
                      <span className={`status-badge ${
                        loan.status === 'ACTIVE' ? 'bg-green-500/20 text-green-300' :
                        loan.status === 'CLOSED' ? 'bg-gray-500/20 text-gray-300' :
                        'bg-yellow-500/20 text-yellow-300'
                      }`}>{loan.status}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-surface-400">Amount: {formatCurrency(Number(loan.amount))}</span>
                      <span className="text-surface-400">Balance: <span className="text-yellow-300">{formatCurrency(Number(loan.balance))}</span></span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-surface-400">Monthly: {formatCurrency(Number(loan.monthlyPayment))}</span>
                      <span className="text-surface-400">Rate: {Number(loan.interestRate).toFixed(1)}%</span>
                    </div>
                  </div>
                ))}
                {loans.length === 0 && (
                  <p className="text-center text-surface-500 py-8">No loans yet. Apply for your first loan!</p>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Payment History</h3>
              <div className="space-y-2">
                {payments.map((p: any) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div>
                      <p className="text-sm text-white">{p.paymentNo}</p>
                      <p className="text-xs text-surface-500">{formatDate(p.receivedAt)} - {p.method?.replace('_', ' ')}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-400">{formatCurrency(Number(p.amount))}</span>
                  </div>
                ))}
                {payments.length === 0 && (
                  <p className="text-center text-surface-500 py-8">No payments yet</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
