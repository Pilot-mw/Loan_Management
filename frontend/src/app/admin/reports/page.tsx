'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, RefreshCw, TrendingUp, Users, DollarSign, Hand } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { reportApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency } from '@/lib/utils';

export default function AdminReports() {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [portfolio, setPortfolio] = useState<any>(null);
  const [collections, setCollections] = useState<any>(null);
  const [branchPerf, setBranchPerf] = useState<any>(null);

  useEffect(() => { loadReports(); }, []);

  const loadReports = async () => {
    setLoading(true);
    try {
      const [portRes, colRes, branchRes] = await Promise.all([
        reportApi.portfolio(),
        reportApi.collections(),
        reportApi.branchPerformance(),
      ]);
      setPortfolio(portRes.data.data);
      setCollections(colRes.data.data);
      setBranchPerf(branchRes.data.data);
    } catch (err) {
      console.error('Failed to load reports', err);
    } finally {
      setLoading(false);
    }
  };

  const summaryCards = [
    { label: 'Total Portfolio', value: portfolio?.totalPortfolio ? formatCurrency(portfolio.totalPortfolio) : 'MWK 0.00', icon: DollarSign, color: 'from-primary-500 to-indigo-500' },
    { label: 'Active Loans', value: portfolio?.activeLoans || 0, icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
    { label: 'Total Customers', value: portfolio?.totalCustomers || 0, icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'Recovery Rate', value: collections?.recoveryRate ? `${collections.recoveryRate.toFixed(1)}%` : '0%', icon: Hand, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'SUPER_ADMIN'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Reports</h1>
              <p className="text-surface-400 text-sm mt-1">System-wide reports and analytics</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadReports}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryCards.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="kpi-card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-400 mb-1">{s.label}</p>
                    <p className="text-2xl font-bold text-white">{s.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                    <s.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Branch Performance</h3>
              {loading ? (
                <div className="h-40 bg-white/5 rounded animate-pulse" />
              ) : branchPerf?.length > 0 ? (
                <div className="space-y-3">
                  {branchPerf.map((b: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                      <div>
                        <p className="text-sm font-medium text-white">{b.branch}</p>
                        <p className="text-xs text-surface-500">{b.loans} loans</p>
                      </div>
                      <span className="text-sm font-semibold text-green-400">{formatCurrency(Number(b.disbursed))}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-surface-500 text-sm text-center py-8">No branch data available</p>
              )}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Collections Summary</h3>
              {loading ? (
                <div className="h-40 bg-white/5 rounded animate-pulse" />
              ) : collections ? (
                <div className="space-y-3">
                  <div className="flex justify-between p-3 rounded-xl bg-white/5">
                    <span className="text-sm text-surface-400">Total Collected</span>
                    <span className="text-sm font-semibold text-green-400">{formatCurrency(Number(collections.totalCollected))}</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-xl bg-white/5">
                    <span className="text-sm text-surface-400">Outstanding</span>
                    <span className="text-sm font-semibold text-yellow-300">{formatCurrency(Number(collections.outstanding))}</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-xl bg-white/5">
                    <span className="text-sm text-surface-400">Overdue</span>
                    <span className="text-sm font-semibold text-red-400">{formatCurrency(Number(collections.overdue))}</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-xl bg-white/5">
                    <span className="text-sm text-surface-400">Recovery Rate</span>
                    <span className="text-sm font-semibold text-primary-300">{collections.recoveryRate?.toFixed(1)}%</span>
                  </div>
                </div>
              ) : (
                <p className="text-surface-500 text-sm text-center py-8">No collections data available</p>
              )}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
