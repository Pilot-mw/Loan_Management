'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Hand, Search, Plus, RefreshCw } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency } from '@/lib/utils';

export default function AdminProducts() {
  const { user } = useAuthStore();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const { data } = await loanApi.getProducts();
      setProducts(data.data || []);
    } catch (err) {
      console.error('Failed to load products', err);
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
              <h1 className="text-2xl font-bold text-white">Loan Products</h1>
              <p className="text-surface-400 text-sm mt-1">Manage loan products and terms</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={loadProducts}>
                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
              </Button>
              <Button variant="gradient" size="sm">
                <Plus className="w-4 h-4 mr-2" /> Add Product
              </Button>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Product</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Code</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Amount Range</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Interest</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Duration</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Fee</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Status</th>
                    <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    [...Array(4)].map((_, i) => (
                      <tr key={i}><td colSpan={8} className="px-6 py-4"><div className="h-6 bg-white/5 rounded animate-pulse" /></td></tr>
                    ))
                  ) : products.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-surface-500">
                        <Hand className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No products found</p>
                      </td>
                    </tr>
                  ) : (
                    products.map((p: any) => (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                              <Hand className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-white">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{p.code}</span></td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-surface-300">{formatCurrency(p.minAmount)} - {formatCurrency(p.maxAmount)}</span>
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{p.interestRate}%</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{p.minDuration}-{p.maxDuration} months</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{p.processingFee}%</span></td>
                        <td className="px-6 py-4">
                          <Badge variant={p.isActive ? 'success' : 'danger'}>{p.isActive ? 'Active' : 'Inactive'}</Badge>
                        </td>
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
