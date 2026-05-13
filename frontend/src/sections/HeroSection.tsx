'use client';

import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Shield, TrendingUp, Users, DollarSign, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const floatAnimation = {
  animate: {
    y: [0, -15, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
};

interface FloatingCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  delay: number;
  position: string;
}

function FloatingCard({ icon, label, value, color, delay, position }: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6 }}
      className={`absolute ${position}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3 + delay, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-card p-4 min-w-[180px] shadow-2xl shadow-black/30"
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
            {icon}
          </div>
          <div>
            <p className="text-xs text-surface-400">{label}</p>
            <p className="text-lg font-bold text-white">{value}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function DashboardMockup() {
  return (
    <div className="relative w-full aspect-[4/3]">
      {/* Main Dashboard Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute inset-0 glass-card overflow-hidden shadow-2xl shadow-primary-500/10"
      >
        {/* Dashboard Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-surface-400 ml-2">Loan Management Dashboard</span>
          </div>
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded bg-white/5" />
            <div className="w-6 h-6 rounded bg-white/5" />
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 grid grid-cols-2 gap-4">
          {/* KPI Cards */}
          <div className="col-span-2 grid grid-cols-2 gap-3">
            {[
              { label: 'Active Loans', value: '1,247', change: '+12.5%', positive: true },
              { label: 'Disbursed Today', value: 'MWK 4.2M', change: '+8.3%', positive: true },
              { label: 'Repayment Rate', value: '96.8%', change: '+2.1%', positive: true },
              { label: 'Avg. Processing', value: '2.4 hrs', change: '-18.2%', positive: true },
            ].map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="bg-white/5 rounded-xl p-3 border border-white/10"
              >
                <p className="text-xs text-surface-400">{kpi.label}</p>
                <p className="text-lg font-bold text-white mt-1">{kpi.value}</p>
                <p className={`text-xs mt-1 ${kpi.positive ? 'text-finance-400' : 'text-red-400'}`}>
                  {kpi.change}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mini Chart Area */}
          <div className="col-span-2 bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-white">Portfolio Overview</p>
              <span className="text-xs text-surface-400">Last 6 months</span>
            </div>
            <div className="flex items-end gap-1.5 h-20">
              {[35, 50, 42, 68, 55, 78].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                  className="flex-1 rounded-t-lg bg-gradient-to-t from-primary-600 to-primary-400 opacity-80 hover:opacity-100 transition-opacity"
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m) => (
                <span key={m} className="text-[10px] text-surface-500">{m}</span>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="col-span-2 bg-white/5 rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-3.5 h-3.5 text-finance-400" />
              <span className="text-xs text-surface-300">Loan #LOAN-0042 approved — MWK 2.5M</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-3.5 h-3.5 text-finance-400" />
              <span className="text-xs text-surface-300">Payment received — MWK 45,750</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-3.5 h-3.5 text-yellow-400" />
              <span className="text-xs text-surface-300">Disbursement pending — MWK 1.8M</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Cards */}
      <FloatingCard
        icon={<Shield className="w-5 h-5 text-white" />}
        label="Security Score"
        value="98.5%"
        color="bg-gradient-to-br from-primary-500 to-purple-600"
        delay={0.8}
        position="-top-4 -right-4"
      />
      <FloatingCard
        icon={<TrendingUp className="w-5 h-5 text-white" />}
        label="Portfolio Growth"
        value="+23.4%"
        color="bg-gradient-to-br from-finance-500 to-emerald-600"
        delay={1.2}
        position="-bottom-4 -left-4"
      />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-purple-500/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[100px]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20">
              <div className="w-2 h-2 rounded-full bg-finance-400 animate-pulse" />
              <span className="text-sm text-primary-300 font-medium">Trusted by 50+ Financial Institutions</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="text-white">Smart Loan Management for </span>
              <span className="gradient-text">Modern Financial Institutions</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg sm:text-xl text-surface-400 leading-relaxed max-w-xl">
              Streamline lending operations with AI-powered automation, secure collections, real-time analytics, and seamless mobile money integrations.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <a href="/login">
                <Button size="lg" variant="gradient" className="text-base px-8 py-6 shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 transition-all duration-300 group">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#demo">
                <Button size="lg" variant="outline" className="text-base px-8 py-6 group">
                  <PlayCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  Request Demo
                </Button>
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-8 pt-4">
              {[
                { icon: Shield, label: 'Secure' },
                { icon: TrendingUp, label: 'Scalable' },
                { icon: Users, label: 'Multi-branch' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-surface-400">
                  <Icon className="w-4 h-4 text-finance-400" />
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-3 rounded-full bg-primary-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
