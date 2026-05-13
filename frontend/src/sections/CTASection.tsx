'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary-500/10 via-purple-500/10 to-primary-500/10 rounded-full blur-[128px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20"
          >
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-300 font-medium">Start your journey today</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight">
            Transform Your Lending{' '}
            <span className="gradient-text">Operations Today</span>
          </h2>

          <p className="text-lg lg:text-xl text-surface-400 max-w-2xl mx-auto leading-relaxed">
            Join 50+ financial institutions already using Capital Finance to streamline lending, reduce risk, and grow their portfolio.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="/login">
              <Button
                size="lg"
                variant="gradient"
                className="text-base px-10 py-6 shadow-2xl shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 group animate-glow"
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <a href="#demo">
              <Button size="lg" variant="outline" className="text-base px-10 py-6 group">
                Schedule Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
          </div>

          <p className="text-sm text-surface-500">No credit card required. Free 14-day trial.</p>
        </motion.div>
      </div>
    </section>
  );
}
