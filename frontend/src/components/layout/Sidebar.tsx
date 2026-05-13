'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Hand, CreditCard, Receipt,
  FileText, Bell, Building2, Shield, Settings, LogOut,
  Menu, X, ChevronLeft, ChevronRight, UserCircle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';

interface SidebarProps {
  role: string;
}

const menuConfig: Record<string, { label: string; icon: any; href: string }[]> = {
  SUPER_ADMIN: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { label: 'Branches', icon: Building2, href: '/admin/branches' },
    { label: 'Users', icon: Users, href: '/admin/users' },
    { label: 'Customers', icon: UserCircle, href: '/admin/customers' },
    { label: 'Loan Products', icon: Hand, href: '/admin/products' },
    { label: 'Applications', icon: FileText, href: '/admin/applications' },
    { label: 'Loans', icon: CreditCard, href: '/admin/loans' },
    { label: 'Payments', icon: Receipt, href: '/admin/payments' },
    { label: 'Reports', icon: FileText, href: '/admin/reports' },
    { label: 'Audit Logs', icon: Shield, href: '/admin/audit' },
    { label: 'Notifications', icon: Bell, href: '/admin/notifications' },
  ],
  BRANCH_MANAGER: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { label: 'Customers', icon: UserCircle, href: '/admin/customers' },
    { label: 'Applications', icon: FileText, href: '/admin/applications' },
    { label: 'Loans', icon: CreditCard, href: '/admin/loans' },
    { label: 'Payments', icon: Receipt, href: '/admin/payments' },
    { label: 'Reports', icon: FileText, href: '/admin/reports' },
    { label: 'Notifications', icon: Bell, href: '/admin/notifications' },
  ],
  LOAN_OFFICER: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/officer' },
    { label: 'Customers', icon: UserCircle, href: '/officer/customers' },
    { label: 'Applications', icon: FileText, href: '/officer/applications' },
    { label: 'Loans', icon: CreditCard, href: '/officer/loans' },
    { label: 'Collections', icon: Hand, href: '/officer/collections' },
  ],
  ACCOUNTANT: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { label: 'Payments', icon: Receipt, href: '/admin/payments' },
    { label: 'Reports', icon: FileText, href: '/admin/reports' },
    { label: 'Loans', icon: CreditCard, href: '/admin/loans' },
  ],
  COLLECTOR: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { label: 'Collections', icon: Hand, href: '/admin/collections' },
    { label: 'Overdue Loans', icon: CreditCard, href: '/admin/overdue' },
  ],
  CUSTOMER: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/customer' },
    { label: 'My Loans', icon: CreditCard, href: '/customer/loans' },
    { label: 'Apply', icon: FileText, href: '/customer/apply' },
    { label: 'Payments', icon: Receipt, href: '/customer/payments' },
    { label: 'Statements', icon: FileText, href: '/customer/statements' },
  ],
};

export function Sidebar({ role }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { logout } = useAuth();
  const { user } = useAuthStore();

  const menuItems = menuConfig[role] || [];

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl glass-card"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <AnimatePresence>
        {(mobileOpen || !collapsed) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              'fixed lg:relative z-40 h-screen flex flex-col glass-card border-r border-white/10 transition-all duration-300',
              collapsed ? 'w-[72px]' : 'w-[260px]'
            )}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              {!collapsed && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                    <Hand className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-white">LMS</span>
                </div>
              )}
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="hidden lg:flex p-1.5 rounded-lg hover:bg-white/10 text-surface-400 hover:text-white transition-colors"
              >
                {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                      isActive
                        ? 'bg-primary-600/20 text-primary-300 border border-primary-500/30'
                        : 'text-surface-400 hover:text-white hover:bg-white/5'
                    )}
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                  </Link>
                );
              })}
            </nav>

            <div className="p-3 border-t border-white/10">
              {!collapsed && user && (
                <div className="flex items-center gap-3 px-3 py-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-surface-500 truncate">{user.role.replace('_', ' ')}</p>
                  </div>
                </div>
              )}
              <button
                onClick={logout}
                className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-surface-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
              >
                <LogOut className="w-5 h-5 shrink-0" />
                {!collapsed && <span className="text-sm font-medium">Logout</span>}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
