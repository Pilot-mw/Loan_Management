'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Shield, Users, UserCircle, Building2, Hand,
  ArrowRight, BarChart3, Bell, CreditCard,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const portals = [
  {
    id: 'admin',
    title: 'Admin Portal',
    description: 'Full system administration, user management, branches, and system configuration',
    icon: Shield,
    roles: ['SUPER_ADMIN'],
    color: 'from-purple-600 to-pink-600',
    href: '/admin',
  },
  {
    id: 'management',
    title: 'Management Portal',
    description: 'Branch operations, loan approvals, analytics, and team management',
    icon: Building2,
    roles: ['SUPER_ADMIN', 'BRANCH_MANAGER'],
    color: 'from-blue-600 to-cyan-600',
    href: '/admin',
  },
  {
    id: 'officer',
    title: 'Loan Officer Portal',
    description: 'Customer registration, loan processing, repayments, and client management',
    icon: Users,
    roles: ['SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER'],
    color: 'from-emerald-600 to-teal-600',
    href: '/officer',
  },
  {
    id: 'accountant',
    title: 'Accountant Portal',
    description: 'Financial reports, payment reconciliation, and accounting operations',
    icon: BarChart3,
    roles: ['SUPER_ADMIN', 'ACCOUNTANT'],
    color: 'from-amber-600 to-orange-600',
    href: '/admin',
  },
  {
    id: 'collector',
    title: 'Collections Portal',
    description: 'Overdue loan management, recovery tracking, and collections',
    icon: Hand,
    roles: ['SUPER_ADMIN', 'COLLECTOR'],
    color: 'from-red-600 to-rose-600',
    href: '/admin',
  },
  {
    id: 'customer',
    title: 'Customer Portal',
    description: 'View loans, apply for credit, track payments, and download statements',
    icon: UserCircle,
    roles: ['SUPER_ADMIN', 'BRANCH_MANAGER', 'LOAN_OFFICER', 'CUSTOMER'],
    color: 'from-primary-600 to-indigo-600',
    href: '/customer',
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuthStore();

  const availablePortals = portals.filter((p) => p.roles.includes(user?.role || ''));

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <header className="glass-card border-b border-white/10 m-4 rounded-2xl">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Loan Management System</h1>
                <p className="text-xs text-surface-400">Enterprise Lending Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-xl hover:bg-white/5 text-surface-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white font-bold">3</span>
              </button>
              {user && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-white">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-surface-500">{user.role.replace('_', ' ')}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white">
              Welcome back, {user?.firstName}
            </h2>
            <p className="text-surface-400 mt-1">Select a portal to get started</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availablePortals.map((portal, index) => (
              <motion.div
                key={portal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => router.push(portal.href)}
                className={cn(
                  'glass-card-hover p-6 cursor-pointer group relative overflow-hidden',
                )}
              >
                <div className={cn(
                  'absolute top-0 left-0 w-full h-1 bg-gradient-to-r',
                  portal.color
                )} />
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center',
                    portal.color
                  )}>
                    <portal.icon className="w-6 h-6 text-white" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-surface-500 group-hover:text-primary-400 transition-colors group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{portal.title}</h3>
                <p className="text-sm text-surface-400">{portal.description}</p>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
