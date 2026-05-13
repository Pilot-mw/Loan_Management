'use client';

import { motion } from 'framer-motion';
import {
  FileCheck, Repeat, Users, Bell, BarChart3,
  ShieldCheck, Smartphone, FileSearch, Building2, BrainCircuit,
} from 'lucide-react';

const features = [
  {
    icon: FileCheck,
    title: 'Loan Processing',
    description: 'Automated loan origination with digital applications, credit scoring, and instant approvals.',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Repeat,
    title: 'Automated Repayments',
    description: 'Schedule recurring payments with mobile money, bank transfers, and standing orders.',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    icon: Users,
    title: 'Customer Management',
    description: '360-degree customer profiles with KYC verification, document management, and guarantor tracking.',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    icon: Bell,
    title: 'Collections & Recovery',
    description: 'Automated collection workflows with reminders, escalation, and recovery tracking.',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Interactive dashboards with portfolio performance, risk metrics, and revenue insights.',
    gradient: 'from-primary-500 to-indigo-600',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Role Management',
    description: 'Granular RBAC with audit trails, approval workflows, and multi-factor authentication.',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    icon: Smartphone,
    title: 'Mobile Money Integration',
    description: 'Seamless integration with Airtel Money, TNM Mpamba, and mobile banking APIs.',
    gradient: 'from-yellow-500 to-orange-600',
  },
  {
    icon: FileSearch,
    title: 'Audit & Compliance',
    description: 'Comprehensive audit logs, regulatory reporting, and compliance monitoring.',
    gradient: 'from-rose-500 to-purple-600',
  },
  {
    icon: Building2,
    title: 'Branch Management',
    description: 'Multi-branch support with centralized control, regional reporting, and performance tracking.',
    gradient: 'from-sky-500 to-blue-600',
  },
  {
    icon: BrainCircuit,
    title: 'AI Credit Scoring',
    description: 'Machine learning models for predictive credit scoring and risk assessment.',
    gradient: 'from-violet-500 to-purple-600',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Features</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Everything You Need to{' '}
            <span className="gradient-text">Scale Lending</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            Enterprise-grade tools designed for modern financial institutions
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative glass-card p-8 h-full hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} p-3 mb-6 shadow-lg`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-surface-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-500/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
