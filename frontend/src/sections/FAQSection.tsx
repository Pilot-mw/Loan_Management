'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Shield, Building2, Smartphone, Sliders, Users } from 'lucide-react';

const faqs = [
  {
    icon: Shield,
    question: 'Is the platform secure?',
    answer: 'Absolutely. We employ AES-256 encryption at rest and TLS 1.3 in transit. Our platform is SOC 2 Type II compliant, ISO 27001 certified, and GDPR compliant. All data is stored in secure, redundant data centers with 99.99% uptime guarantee.',
  },
  {
    icon: Building2,
    question: 'Can multiple branches use it?',
    answer: 'Yes. Our platform supports unlimited branches with centralized management. Each branch can have its own users, loan products, and reporting while the head office maintains full visibility and control across all locations.',
  },
  {
    icon: Smartphone,
    question: 'Does it support mobile money?',
    answer: 'Yes, we integrate with all major mobile money platforms including Airtel Money, TNM Mpamba, and mobile banking APIs. Customers can make payments, receive disbursements, and track transactions directly from their phones.',
  },
  {
    icon: Sliders,
    question: 'Can we customize loan products?',
    answer: 'Absolutely. You can create unlimited loan products with custom interest rates, repayment schedules, fees, penalties, and eligibility criteria. Each product can be tailored to different customer segments and risk profiles.',
  },
  {
    icon: Users,
    question: 'Does it support SACCO operations?',
    answer: 'Yes, our platform has dedicated SACCO management features including share capital management, member registration, dividend processing, group lending, and regulatory compliance reporting for SACCOs.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/30 to-surface-950" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            Everything you need to know about our platform
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const Icon = faq.icon;
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center gap-4 p-6 text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary-400" />
                  </div>
                  <span className="flex-1 text-white font-medium">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-surface-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div className="w-10 h-0.5 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full mb-4" />
                        <p className="text-surface-400 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
