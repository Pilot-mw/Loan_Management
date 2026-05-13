'use client';

import { motion } from 'framer-motion';
import {
  Shield, Key, FileLock, Search, Siren, Cloud,
  CheckCircle,
} from 'lucide-react';

const securityFeatures = [
  {
    icon: Key,
    title: 'JWT Authentication',
    description: 'Secure token-based authentication with refresh tokens and session management.',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Shield,
    title: 'Role-Based Access Control',
    description: 'Granular permissions with role-based access for staff, managers, and administrators.',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    icon: FileLock,
    title: 'Data Encryption',
    description: 'AES-256 encryption at rest and TLS 1.3 in transit for all sensitive data.',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    icon: Search,
    title: 'Audit Trails',
    description: 'Comprehensive audit logs tracking every action with user, timestamp, and IP details.',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    icon: Siren,
    title: 'Fraud Prevention',
    description: 'AI-powered fraud detection with real-time alerts and automated risk scoring.',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    icon: Cloud,
    title: 'Secure Cloud Architecture',
    description: 'Enterprise cloud infrastructure with 99.99% uptime, backups, and disaster recovery.',
    gradient: 'from-primary-500 to-indigo-600',
  },
];

const certifications = [
  'SOC 2 Type II Compliant',
  'ISO 27001 Certified',
  'PCI DSS Level 1',
  'GDPR Compliant',
];

export default function SecuritySection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Security</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Enterprise-Grade{' '}
            <span className="gradient-text">Security</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            Your data is protected with the highest security standards
          </p>
        </motion.div>

        {/* Security Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={cert}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <Shield className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-surface-300 font-medium">{cert}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="glass-card p-6 h-full hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} p-3 mb-5 shadow-lg`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-surface-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-6 h-6 text-finance-400" />
            <span className="text-lg font-semibold text-white">Your Data is Protected</span>
          </div>
          <p className="text-surface-400 text-sm max-w-2xl mx-auto">
            We employ the highest encryption standards and security protocols to ensure your financial data remains safe, compliant, and confidential at all times.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
