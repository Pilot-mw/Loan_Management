'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, RefreshCw, Download } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function CustomerStatements() {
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
              <h1 className="text-2xl font-bold text-white">Statements</h1>
              <p className="text-surface-400 text-sm mt-1">Download loan statements</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadLoans}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="glass-card p-5 animate-pulse">
                  <div className="h-5 bg-white/10 rounded w-40 mb-3" />
                  <div className="h-4 bg-white/10 rounded w-full mb-2" />
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : loans.length === 0 ? (
            <div className="glass-card p-12 text-center text-surface-500">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No statements available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {loans.map((l: any, i: number) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card-hover p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{l.loanNo}</p>
                        <p className="text-xs text-surface-400">{formatCurrency(Number(l.amount))} - {l.status}</p>
                        <p className="text-xs text-surface-500">Opened: {formatDate(l.createdAt)}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-1" /> PDF
                    </Button>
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
