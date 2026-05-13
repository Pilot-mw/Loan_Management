'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Youtube, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Product: ['Features', 'Services', 'Pricing', 'Integrations', 'API Documentation', 'Changelog'],
  Company: ['About Us', 'Careers', 'Press Kit', 'Blog', 'Partners', 'Contact'],
  Resources: ['Help Center', 'Documentation', 'Community', 'Webinars', 'Status', 'Security'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'SLA', 'Licenses'],
};

export default function FooterSection() {
  return (
    <footer className="relative border-t border-white/10 bg-surface-950">
      {/* Gradient Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <span className="text-white font-bold text-lg">CF</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white">Capital</span>
                <span className="text-xl font-bold text-primary-400">Finance</span>
              </div>
            </div>
            <p className="text-surface-400 text-sm leading-relaxed max-w-sm">
              Enterprise loan management platform powering financial institutions across Africa. Secure, scalable, and built for modern lending.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-surface-400">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span className="text-sm">Lilongwe, Malawi</span>
              </div>
              <div className="flex items-center gap-3 text-surface-400">
                <Phone className="w-4 h-4 text-primary-400" />
                <span className="text-sm">+265 991 234 567</span>
              </div>
              <div className="flex items-center gap-3 text-surface-400">
                <Mail className="w-4 h-4 text-primary-400" />
                <span className="text-sm">hello@capitalfinance.mw</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-200 group"
                >
                  <Icon className="w-4 h-4 text-surface-400 group-hover:text-primary-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-surface-400 hover:text-primary-400 transition-colors duration-200 flex items-center gap-1 group"
                      >
                        {link}
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-surface-500">
              &copy; {new Date().getFullYear()} Capital Finance. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-sm text-surface-500">Privacy Policy</span>
              <span className="text-sm text-surface-500">Terms of Service</span>
              <span className="text-sm text-surface-500">Cookie Policy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
