'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users, FileText, CreditCard, Hand, RefreshCw,
  UserPlus, Search,
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { customerApi, loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function OfficerDashboard() {
  const { user } = useAuthStore();
  const [customers, setCustomers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ customers: 0, applications: 0, activeLoans: 0, collections: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [custRes, appRes] = await Promise.all([
        customerApi.getAll({ limit: '5' }),
        loanApi.getApplications({ limit: '5' }),
      ]);
      setCustomers(custRes.data.data);
      setApplications(appRes.data.data);
      setStats({
        customers: custRes.data.total || 0,
        applications: appRes.data.total || 0,
        activeLoans: 0,
        collections: 0,
      });
    } catch (err) {
      console.error('Failed to load data', err);
    } finally {
      setLoading(false);
    }
  };

  const kpis = [
    { label: 'My Customers', value: stats.customers, icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'Applications', value: stats.applications, icon: FileText, color: 'from-amber-500 to-orange-500' },
    { label: 'Active Loans', value: stats.activeLoans, icon: CreditCard, color: 'from-emerald-500 to-teal-500' },
    { label: 'Collections', value: stats.collections, icon: Hand, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'LOAN_OFFICER'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Loan Officer Dashboard</h1>
              <p className="text-surface-400 text-sm mt-1">Manage your customers and loan portfolio</p>
            </div>
            <Button variant="gradient" size="sm" onClick={loadData}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="kpi-card"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-surface-400 mb-1">{kpi.label}</p>
                    <p className="text-2xl font-bold text-white">{kpi.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center`}>
                    <kpi.icon className="w-5 h-5 text-white" />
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
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Recent Customers</h3>
                <Button variant="ghost" size="sm">
                  <UserPlus className="w-4 h-4 mr-1" /> Add
                </Button>
              </div>
              <div className="space-y-3">
                {customers.map((c: any) => (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-xs text-white font-bold">
                        {c.firstName.charAt(0)}{c.lastName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">{c.firstName} {c.lastName}</p>
                        <p className="text-xs text-surface-500">{c.phone}</p>
                      </div>
                    </div>
                    <span className={`status-badge ${c.isKycVerified ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                      {c.isKycVerified ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Pending Applications</h3>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="space-y-3">
                {applications.map((app: any) => (
                  <div key={app.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div>
                      <p className="text-sm text-white font-medium">{app.customer?.firstName} {app.customer?.lastName}</p>
                      <p className="text-xs text-surface-500">{app.product?.name} - {formatCurrency(Number(app.amount))}</p>
                    </div>
                    <span className="status-badge bg-yellow-500/20 text-yellow-300">{app.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
