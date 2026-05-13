'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, RefreshCw, Eye } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function CustomerLoans() {
  const { user } = useAuthStore();
  const [loans, setLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadLoans(); }, []);

  const loadLoans = async () => {
    setLoading(true);
    try {
      const { data } = await loanApi.getAll();
      setLoans(data.data || []);
    } catch (err) {
      console.error('Failed to load loans', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'CUSTOMER'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">My Loans</h1>
              <p className="text-surface-400 text-sm mt-1">View your loan portfolio</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadLoans}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-6 animate-pulse">
                  <div className="h-5 bg-white/10 rounded w-32 mb-3" />
                  <div className="h-4 bg-white/10 rounded w-full mb-2" />
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : loans.length === 0 ? (
            <div className="glass-card p-12 text-center text-surface-500">
              <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="mb-2">You have no loans yet</p>
              <Button variant="gradient" size="sm">Apply for a Loan</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {loans.map((l: any, i: number) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card-hover p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{l.loanNo}</h3>
                      <p className="text-sm text-surface-400">{l.product?.name || 'Loan'}</p>
                    </div>
                    <Badge variant={
                      l.status === 'ACTIVE' ? 'success' : l.status === 'CLOSED' ? 'default' :
                      l.status === 'OVERDUE' ? 'danger' : l.status === 'APPROVED' ? 'info' : 'warning'
                    }>{l.status}</Badge>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-surface-500">Amount</p>
                      <p className="text-sm font-semibold text-white">{formatCurrency(Number(l.amount))}</p>
                    </div>
                    <div>
                      <p className="text-xs text-surface-500">Balance</p>
                      <p className="text-sm font-semibold text-yellow-300">{formatCurrency(Number(l.balance))}</p>
                    </div>
                    <div>
                      <p className="text-xs text-surface-500">Monthly</p>
                      <p className="text-sm text-surface-300">{formatCurrency(Number(l.monthlyPayment))}</p>
                    </div>
                    <div>
                      <p className="text-xs text-surface-500">Interest Rate</p>
                      <p className="text-sm text-surface-300">{Number(l.interestRate).toFixed(1)}%</p>
                    </div>
                  </div>
                  {l.isOverdue && (
                    <div className="mt-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                      <p className="text-sm text-red-300">Overdue by {l.overdueDays} days</p>
                    </div>
                  )}
                  <div className="mt-4 pt-4 border-t border-white/5 flex justify-end gap-2">
                    <Button variant="outline" size="sm"><Eye className="w-4 h-4 mr-1" /> Schedule</Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
