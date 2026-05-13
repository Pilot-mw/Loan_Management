'use client';

import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line,
} from 'recharts';
import { TrendingUp, DollarSign, Users, Activity, ArrowUpRight } from 'lucide-react';

const portfolioData = [
  { month: 'Jan', loans: 28, disbursed: 1200000 },
  { month: 'Feb', loans: 35, disbursed: 1800000 },
  { month: 'Mar', loans: 42, disbursed: 2200000 },
  { month: 'Apr', loans: 38, disbursed: 1900000 },
  { month: 'May', loans: 52, disbursed: 2800000 },
  { month: 'Jun', loans: 48, disbursed: 2500000 },
];

const collectionData = [
  { name: 'On Time', value: 68 },
  { name: 'Late < 30', value: 18 },
  { name: 'Late > 30', value: 10 },
  { name: 'Default', value: 4 },
];

const COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444'];

const revenueData = [
  { month: 'Jan', revenue: 85000, expenses: 45000 },
  { month: 'Feb', revenue: 95000, expenses: 48000 },
  { month: 'Mar', revenue: 110000, expenses: 52000 },
  { month: 'Apr', revenue: 105000, expenses: 50000 },
  { month: 'May', revenue: 135000, expenses: 55000 },
  { month: 'Jun', revenue: 145000, expenses: 58000 },
];

const kpis = [
  { label: 'Total Portfolio', value: 'MWK 12.4M', change: '+18.2%', icon: DollarSign, color: 'from-emerald-500 to-green-600' },
  { label: 'Active Loans', value: '1,247', change: '+12.5%', icon: Activity, color: 'from-blue-500 to-cyan-600' },
  { label: 'Total Customers', value: '8,432', change: '+22.3%', icon: Users, color: 'from-purple-500 to-pink-600' },
  { label: 'Recovery Rate', value: '96.8%', change: '+2.1%', icon: TrendingUp, color: 'from-orange-500 to-red-600' },
];

export default function AnalyticsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/30 to-surface-950" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Analytics</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Real-Time{' '}
            <span className="gradient-text">Dashboard Analytics</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            Make data-driven decisions with powerful analytics and insights
          </p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 group hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.color} p-2.5 shadow-lg`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-finance-400" />
                </div>
                <p className="text-sm text-surface-400 mb-1">{kpi.label}</p>
                <p className="text-2xl font-bold text-white">{kpi.value}</p>
                <p className="text-xs text-finance-400 mt-1">{kpi.change} vs last month</p>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Portfolio Trend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-1">Portfolio Trend</h3>
            <p className="text-sm text-surface-400 mb-6">Monthly loan disbursements</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={portfolioData}>
                  <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="disbursed" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Collection Health */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-1">Collection Health</h3>
            <p className="text-sm text-surface-400 mb-6">Portfolio by payment status</p>
            <div className="flex items-center gap-8 h-72">
              <div className="w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={collectionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {collectionData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: '#1e293b',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        color: '#fff',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {collectionData.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-sm text-surface-400">{item.name}</span>
                    <span className="text-sm font-medium text-white ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Revenue vs Expenses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 lg:col-span-2"
          >
            <h3 className="text-lg font-semibold text-white mb-1">Revenue & Expenses</h3>
            <p className="text-sm text-surface-400 mb-6">Monthly financial performance</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e' }} />
                  <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
