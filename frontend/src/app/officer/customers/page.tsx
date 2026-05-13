'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, UserPlus, RefreshCw, Eye } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { customerApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatPhone } from '@/lib/utils';

export default function OfficerCustomers() {
  const { user } = useAuthStore();
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { loadCustomers(); }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (search) params.search = search;
      const { data } = await customerApi.getAll(params);
      setCustomers(data.data || []);
    } catch (err) {
      console.error('Failed to load customers', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'LOAN_OFFICER'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">My Customers</h1>
              <p className="text-surface-400 text-sm mt-1">Manage your registered customers</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={loadCustomers}>
                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
              </Button>
              <Button variant="gradient" size="sm">
                <UserPlus className="w-4 h-4 mr-2" /> Add Customer
              </Button>
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="glass-card p-5 animate-pulse">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-white/10" />
                    <div className="flex-1">
                      <div className="h-4 bg-white/10 rounded w-24 mb-2" />
                      <div className="h-3 bg-white/10 rounded w-16" />
                    </div>
                  </div>
                  <div className="h-3 bg-white/10 rounded w-full mb-2" />
                  <div className="h-3 bg-white/10 rounded w-3/4" />
                </div>
              ))
            ) : customers.length === 0 ? (
              <div className="col-span-full glass-card p-12 text-center text-surface-500">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No customers found</p>
              </div>
            ) : (
              customers.map((c: any, i: number) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass-card-hover p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-sm text-white font-bold">
                        {c.firstName?.charAt(0)}{c.lastName?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{c.firstName} {c.lastName}</p>
                        <p className="text-xs text-surface-500">{c.customerNo}</p>
                      </div>
                    </div>
                    <Badge variant={c.isKycVerified ? 'success' : 'warning'}>
                      {c.isKycVerified ? 'Verified' : 'Pending'}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-xs text-surface-400">
                    <p>{formatPhone(c.phone)}</p>
                    <p>{c.email || 'No email'}</p>
                    <p>ID: {c.nationalId}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/5 flex justify-end">
                    <Button variant="ghost" size="sm"><Eye className="w-4 h-4 mr-1" /> View</Button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
