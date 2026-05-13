'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Hand, CreditCard, TrendingUp, DollarSign,
  AlertTriangle, BarChart3, RefreshCw,
} from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { reportApi } from '@/services/api';
import { formatCurrency } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const { data: d } = await reportApi.dashboard();
      setData(d.data);
    } catch (err) {
      console.error('Failed to load dashboard', err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      label: 'Total Customers',
      value: data?.stats?.totalCustomers || 0,
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      change: '+12%',
    },
    {
      label: 'Active Loans',
      value: data?.stats?.activeLoans || 0,
      icon: CreditCard,
      color: 'from-emerald-500 to-teal-500',
      change: '+8%',
    },
    {
      label: 'Total Revenue',
      value: formatCurrency(data?.stats?.totalPayments || 0),
      icon: DollarSign,
      color: 'from-primary-500 to-indigo-500',
      change: '+15%',
    },
    {
      label: 'Recovery Rate',
      value: `${(data?.stats?.recoveryRate || 0).toFixed(1)}%`,
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      change: '+3%',
    },
    {
      label: 'Overdue Loans',
      value: data?.stats?.overdueLoans || 0,
      icon: AlertTriangle,
      color: 'from-red-500 to-rose-500',
      change: '-5%',
      negative: true,
    },
    {
      label: 'Pending Apps',
      value: data?.stats?.pendingApplications || 0,
      icon: BarChart3,
      color: 'from-amber-500 to-orange-500',
      change: '+2',
    },
  ];

  const chartData = [
    { month: 'Jan', disbursements: 42000000, collections: 32000000 },
    { month: 'Feb', disbursements: 38000000, collections: 35000000 },
    { month: 'Mar', disbursements: 45000000, collections: 38000000 },
    { month: 'Apr', disbursements: 52000000, collections: 41000000 },
    { month: 'May', disbursements: 48000000, collections: 44000000 },
    { month: 'Jun', disbursements: 55000000, collections: 48000000 },
  ];

  const pieData = [
    { name: 'Performing', value: 65 },
    { name: 'Under 30 days', value: 15 },
    { name: '30-60 days', value: 10 },
    { name: '60-90 days', value: 6 },
    { name: 'Written off', value: 4 },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-950 flex">
        <Sidebar role={user?.role || 'SUPER_ADMIN'} />
        <main className="flex-1 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-4 bg-white/10 rounded w-24 mb-4" />
                <div className="h-8 bg-white/10 rounded w-32" />
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'SUPER_ADMIN'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-surface-400 text-sm mt-1">System overview and analytics</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadDashboard}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1">
                  <span className={`text-xs ${stat.negative ? 'text-red-400' : 'text-green-400'}`}>{stat.change}</span>
                  <span className="text-xs text-surface-500">vs last month</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Disbursements vs Collections</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="disbursements" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="collections" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                    <Tooltip
                      contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      labelStyle={{ color: '#fff' }}
                      formatter={(value: number) => [formatCurrency(value)]}
                    />
                    <Area type="monotone" dataKey="disbursements" stroke="#6366f1" fill="url(#disbursements)" strokeWidth={2} />
                    <Area type="monotone" dataKey="collections" stroke="#22c55e" fill="url(#collections)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Portfolio Risk Distribution</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend
                      formatter={(value) => <span className="text-surface-400 text-sm">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Recent Loans</h3>
              <div className="space-y-3">
                {data?.recentLoans?.map((loan: any) => (
                  <div key={loan.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div>
                      <p className="text-sm text-white font-medium">{loan.customer?.firstName} {loan.customer?.lastName}</p>
                      <p className="text-xs text-surface-500">{formatCurrency(Number(loan.amount))}</p>
                    </div>
                    <span className={`status-badge ${loan.status === 'ACTIVE' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                      {loan.status}
                    </span>
                  </div>
                ))}
                {(!data?.recentLoans || data.recentLoans.length === 0) && (
                  <p className="text-surface-500 text-sm text-center py-8">No recent loans</p>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Recent Payments</h3>
              <div className="space-y-3">
                {data?.recentPayments?.map((payment: any) => (
                  <div key={payment.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                    <div>
                      <p className="text-sm text-white font-medium">
                        {payment.loan?.customer?.firstName} {payment.loan?.customer?.lastName}
                      </p>
                      <p className="text-xs text-surface-500">{payment.method?.replace('_', ' ')}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-400">{formatCurrency(Number(payment.amount))}</span>
                  </div>
                ))}
                {(!data?.recentPayments || data.recentPayments.length === 0) && (
                  <p className="text-surface-500 text-sm text-center py-8">No recent payments</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
