'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, RefreshCw, Send } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function CustomerApply() {
  const { user } = useAuthStore();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [form, setForm] = useState({ amount: '', duration: '', purpose: '' });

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setSubmitting(true);
    try {
      await loanApi.apply({
        productId: selectedProduct.id,
        amount: Number(form.amount),
        duration: Number(form.duration),
        purpose: form.purpose,
      });
      toast({ title: 'Application submitted', description: 'Your loan application has been submitted for review', variant: 'success' });
      setForm({ amount: '', duration: '', purpose: '' });
      setSelectedProduct(null);
    } catch (err: any) {
      toast({ title: 'Application failed', description: err.response?.data?.message || 'Something went wrong', variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'CUSTOMER'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Apply for Loan</h1>
              <p className="text-surface-400 text-sm mt-1">Choose a product and submit your application</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadProducts}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold text-white">Select Product</h3>
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="glass-card p-5 animate-pulse">
                      <div className="h-5 bg-white/10 rounded w-24 mb-3" />
                      <div className="h-4 bg-white/10 rounded w-full mb-2" />
                      <div className="h-4 bg-white/10 rounded w-3/4" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map((p: any) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setSelectedProduct(p)}
                      className={`glass-card-hover p-5 cursor-pointer border-2 transition-colors ${
                        selectedProduct?.id === p.id ? 'border-primary-500' : 'border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-white">{p.name}</h4>
                        <Badge variant={p.isActive ? 'success' : 'danger'}>{p.isActive ? 'Active' : 'Inactive'}</Badge>
                      </div>
                      <p className="text-xs text-surface-400 mb-3">{p.description || 'No description'}</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <span className="text-surface-500">Amount: <span className="text-surface-300">{formatCurrency(p.minAmount)} - {formatCurrency(p.maxAmount)}</span></span>
                        <span className="text-surface-500">Interest: <span className="text-surface-300">{p.interestRate}%</span></span>
                        <span className="text-surface-500">Duration: <span className="text-surface-300">{p.minDuration}-{p.maxDuration} months</span></span>
                        <span className="text-surface-500">Fee: <span className="text-surface-300">{p.processingFee}%</span></span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Application Form</CardTitle>
                  <CardDescription>Fill in the details for your loan</CardDescription>
                </CardHeader>
                <CardContent>
                  {!selectedProduct ? (
                    <p className="text-sm text-surface-500 text-center py-8">Select a product to begin</p>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Label>Product</Label>
                        <p className="text-sm font-medium text-white mt-1">{selectedProduct.name}</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amount">Loan Amount</Label>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="Enter amount"
                          value={form.amount}
                          onChange={(e) => setForm(f => ({ ...f, amount: e.target.value }))}
                          min={selectedProduct.minAmount}
                          max={selectedProduct.maxAmount}
                          required
                        />
                        <p className="text-xs text-surface-500">Min: {formatCurrency(selectedProduct.minAmount)} - Max: {formatCurrency(selectedProduct.maxAmount)}</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration (months)</Label>
                        <Input
                          id="duration"
                          type="number"
                          placeholder="Number of months"
                          value={form.duration}
                          onChange={(e) => setForm(f => ({ ...f, duration: e.target.value }))}
                          min={selectedProduct.minDuration}
                          max={selectedProduct.maxDuration}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="purpose">Purpose</Label>
                        <Input
                          id="purpose"
                          placeholder="Reason for loan"
                          value={form.purpose}
                          onChange={(e) => setForm(f => ({ ...f, purpose: e.target.value }))}
                        />
                      </div>
                      <Button type="submit" className="w-full gap-2" disabled={submitting}>
                        {submitting ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <><Send className="w-4 h-4" /> Submit Application</>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
