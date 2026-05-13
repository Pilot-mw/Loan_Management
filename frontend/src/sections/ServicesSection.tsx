'use client';

import { motion } from 'framer-motion';
import {
  Globe, Building2, PiggyBank, Bell,
  ShieldAlert, FileText, UserPlus, Smartphone,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Globe,
    title: 'Digital Loan Management',
    description: 'End-to-end digital loan lifecycle management from application to disbursement and repayment tracking.',
    gradient: 'from-blue-500 to-cyan-600',
    stats: '10,000+ loans processed',
  },
  {
    icon: Building2,
    title: 'Microfinance Automation',
    description: 'Tailored solutions for microfinance institutions with group lending and progressive lending models.',
    gradient: 'from-emerald-500 to-green-600',
    stats: '200+ MFI partners',
  },
  {
    icon: PiggyBank,
    title: 'SACCO Management',
    description: 'Complete SACCO management with share capital, dividend processing, and member portal.',
    gradient: 'from-purple-500 to-pink-600',
    stats: '150+ SACCOs served',
  },
  {
    icon: Bell,
    title: 'Loan Collection Systems',
    description: 'Automated collection workflows with SMS/email reminders, payment links, and field agent management.',
    gradient: 'from-orange-500 to-red-600',
    stats: '96.8% recovery rate',
  },
  {
    icon: ShieldAlert,
    title: 'Credit Risk Monitoring',
    description: 'Real-time credit risk assessment with portfolio at risk (PAR) analysis and early warning triggers.',
    gradient: 'from-teal-500 to-cyan-600',
    stats: 'Real-time monitoring',
  },
  {
    icon: FileText,
    title: 'Financial Reporting',
    description: 'Comprehensive financial reports including income statements, balance sheets, and regulatory filings.',
    gradient: 'from-primary-500 to-indigo-600',
    stats: '50+ report templates',
  },
  {
    icon: UserPlus,
    title: 'Customer Onboarding',
    description: 'Digital customer onboarding with biometric KYC, document verification, and instant account activation.',
    gradient: 'from-yellow-500 to-orange-600',
    stats: '< 5 min onboarding',
  },
  {
    icon: Smartphone,
    title: 'Mobile Banking Integration',
    description: 'Seamless mobile banking integration supporting Airtel Money, TNM Mpamba, and bank APIs.',
    gradient: 'from-violet-500 to-purple-600',
    stats: '10+ integrations',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/50 to-surface-950" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Comprehensive{' '}
            <span className="gradient-text">Lending Solutions</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            From origination to recovery — everything you need under one platform
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="relative glass-card p-6 h-full overflow-hidden">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} p-2.5 mb-4 shadow-lg`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-surface-400 text-sm leading-relaxed mb-4">{service.description}</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-finance-400" />
                    <span className="text-xs text-finance-400 font-medium">{service.stats}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="#demo">
            <Button variant="outline" size="lg" className="group text-base">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
