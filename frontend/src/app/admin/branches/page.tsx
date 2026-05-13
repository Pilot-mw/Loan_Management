'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Search, Plus, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { branchApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatDate } from '@/lib/utils';

export default function AdminBranches() {
  const { user } = useAuthStore();
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { loadBranches(); }, []);

  const loadBranches = async () => {
    setLoading(true);
    try {
      const { data } = await branchApi.getAll();
      setBranches(data.data || []);
    } catch (err) {
      console.error('Failed to load branches', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'SUPER_ADMIN'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Branches</h1>
              <p className="text-surface-400 text-sm mt-1">Manage company branches</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={loadBranches}>
                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
              </Button>
              <Button variant="gradient" size="sm">
                <Plus className="w-4 h-4 mr-2" /> Add Branch
              </Button>
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <Input placeholder="Search branches..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Branch Name</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Code</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Type</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Region</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Phone</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Status</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Users</th>
                    <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    [...Array(4)].map((_, i) => (
                      <tr key={i}><td colSpan={8} className="px-6 py-4"><div className="h-6 bg-white/5 rounded animate-pulse" /></td></tr>
                    ))
                  ) : branches.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-surface-500">
                        <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No branches found</p>
                      </td>
                    </tr>
                  ) : (
                    branches.map((b: any) => (
                      <tr key={b.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                              <Building2 className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-white">{b.branchName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{b.branchCode}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{b.branchType || '-'}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{b.region || '-'}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{b.phone || '-'}</span></td>
                        <td className="px-6 py-4">
                          <Badge variant={b.status === 'active' ? 'success' : 'danger'}>{b.status === 'active' ? 'Active' : 'Inactive'}</Badge>
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{b._count?.users || 0}</span></td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm">Edit</Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
