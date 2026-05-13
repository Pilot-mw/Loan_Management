'use client';

import { motion } from 'framer-motion';
import { Building2, Landmark, Banknote, PiggyBank } from 'lucide-react';

const institutions = [
  { name: 'First Capital Bank', icon: Landmark },
  { name: 'National Bank', icon: Building2 },
  { name: 'EcoLend Finance', icon: Banknote },
  { name: 'SACCO Unity', icon: PiggyBank },
  { name: 'Mikolo Microfinance', icon: Banknote },
  { name: 'CreditPro', icon: Landmark },
  { name: 'FinTrust', icon: Building2 },
  { name: 'AfriLend', icon: PiggyBank },
];

export default function TrustedBySection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-surface-400 text-sm font-medium uppercase tracking-widest">
            Trusted by Financial Institutions Across Africa
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {institutions.map((inst, i) => {
            const Icon = inst.icon;
            return (
              <motion.div
                key={inst.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:from-primary-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                  <Icon className="w-6 h-6 text-surface-400 group-hover:text-primary-400 transition-colors" />
                </div>
                <span className="text-sm text-surface-400 text-center group-hover:text-white transition-colors">
                  {inst.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
