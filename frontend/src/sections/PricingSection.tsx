'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter',
    price: 'MWK 150,000',
    period: '/month',
    description: 'Perfect for small lending businesses getting started',
    features: [
      'Up to 500 customers',
      'Basic loan management',
      'Mobile money integration',
      'Email notifications',
      'Basic reporting',
      'Single branch',
      'Email support',
    ],
    gradient: 'from-blue-500 to-cyan-600',
    popular: false,
  },
  {
    name: 'Professional',
    price: 'MWK 450,000',
    period: '/month',
    description: 'Ideal for growing financial institutions',
    features: [
      'Up to 5,000 customers',
      'Advanced loan management',
      'Multi-channel payments',
      'SMS & email notifications',
      'Advanced analytics',
      'Multi-branch support',
      'Priority support',
      'API access',
      'Custom workflows',
    ],
    gradient: 'from-purple-500 to-pink-600',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large institutions with complex needs',
    features: [
      'Unlimited customers',
      'Full platform access',
      'All payment integrations',
      'Custom notifications',
      'Real-time analytics',
      'Unlimited branches',
      'Dedicated account manager',
      'Full API access',
      'Custom development',
      'SLA guarantee',
      'On-premise option',
    ],
    gradient: 'from-primary-500 to-indigo-600',
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Pricing</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            Choose the plan that fits your institution
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative group ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                >
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-500 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-primary-500/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                </motion.div>
              )}

              <div className={`glass-card p-8 h-full relative overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? 'border-primary-500/30 shadow-xl shadow-primary-500/10 hover:shadow-primary-500/20'
                  : 'hover:shadow-xl hover:shadow-primary-500/5'
              }`}>
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent pointer-events-none" />
                )}

                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-surface-400 text-sm mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-surface-400 text-sm ml-1">{plan.period}</span>}
                  </div>

                  <a href="/login">
                    <Button
                      variant={plan.popular ? 'gradient' : 'outline'}
                      className={`w-full mb-8 ${plan.popular ? 'shadow-lg shadow-primary-500/25' : ''}`}
                      size="lg"
                    >
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>

                  <div className="space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-finance-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-surface-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
