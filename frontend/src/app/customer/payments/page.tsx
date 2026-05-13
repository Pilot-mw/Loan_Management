'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Receipt, RefreshCw } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { paymentApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function CustomerPayments() {
  const { user } = useAuthStore();
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadPayments(); }, []);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const { data } = await paymentApi.getAll();
      setPayments(data.data || []);
    } catch (err) {
      console.error('Failed to load payments', err);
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
              <h1 className="text-2xl font-bold text-white">Payment History</h1>
              <p className="text-surface-400 text-sm mt-1">View all your payments</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadPayments}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="glass-card p-4 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-32 mb-2" />
                  <div className="h-3 bg-white/10 rounded w-24" />
                </div>
              ))}
            </div>
          ) : payments.length === 0 ? (
            <div className="glass-card p-12 text-center text-surface-500">
              <Receipt className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No payments yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {payments.map((p: any, i: number) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass-card-hover p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                        <Receipt className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{p.paymentNo}</p>
                        <p className="text-xs text-surface-500">{formatDate(p.receivedAt)} - {p.method?.replace('_', ' ')}</p>
                        {p.loan && <p className="text-xs text-surface-500">Loan: {p.loan.loanNo}</p>}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-400">{formatCurrency(Number(p.amount))}</p>
                      <Badge variant={p.status === 'COMPLETED' ? 'success' : p.status === 'FAILED' ? 'danger' : 'warning'}>{p.status}</Badge>
                    </div>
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
