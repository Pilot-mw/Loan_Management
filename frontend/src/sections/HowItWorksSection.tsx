'use client';

import { motion } from 'framer-motion';
import { UserPlus, FileText, CheckCircle, Send, BarChart3, ScrollText } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Customer Registration',
    description: 'Register customers with digital KYC, biometric verification, and instant document upload.',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: FileText,
    title: 'Loan Application',
    description: 'Submit loan applications with automated credit scoring and eligibility checks.',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    icon: CheckCircle,
    title: 'Verification & Approval',
    description: 'Multi-level approval workflows with automated verification and risk assessment.',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    icon: Send,
    title: 'Loan Disbursement',
    description: 'Instant disbursement via mobile money, bank transfer, or cash pickup.',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    icon: BarChart3,
    title: 'Repayment Tracking',
    description: 'Automated repayment schedules with SMS reminders and multiple payment channels.',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    icon: ScrollText,
    title: 'Collections & Reporting',
    description: 'Automated collections with detailed reporting, analytics, and compliance documentation.',
    gradient: 'from-primary-500 to-indigo-600',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Process</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            How It{' '}
            <span className="gradient-text">Works</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            From application to repayment in six simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/40 via-purple-500/40 to-primary-500/40 -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className={`glass-card p-6 lg:p-8 max-w-lg ${isEven ? 'lg:ml-auto' : 'lg:mr-auto'}`}>
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} p-3 shadow-lg shrink-0`}>
                          <Icon className="w-full h-full text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                      </div>
                      <p className="text-surface-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative hidden lg:flex items-center justify-center">
                    <div className="absolute w-8 h-8 rounded-full bg-surface-900 border-4 border-primary-500/50 shadow-lg shadow-primary-500/20 z-10" />
                  </div>

                  {/* Empty space for the other side */}
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
