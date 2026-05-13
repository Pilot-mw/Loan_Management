'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. James Mwale',
    role: 'CEO, First Capital Bank',
    quote: 'Capital Finance transformed our lending operations. We reduced processing time by 70% and improved our portfolio performance significantly.',
    rating: 5,
    initials: 'JM',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    name: 'Sarah Kondwani',
    role: 'Managing Director, EcoLend Finance',
    quote: 'The automated collections and mobile money integration have been game-changers for our microfinance operations across Malawi.',
    rating: 5,
    initials: 'SK',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    name: 'Peter Nyirenda',
    role: 'Chairman, SACCO Unity',
    quote: 'Finally, a platform that understands SACCO operations. Share capital management and dividend processing have never been easier.',
    rating: 5,
    initials: 'PN',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    name: 'Grace Banda',
    role: 'Operations Director, Mikolo Microfinance',
    quote: 'Real-time analytics and AI credit scoring helped us reduce default rates by 45%. The ROI has been exceptional.',
    rating: 5,
    initials: 'GB',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    name: 'Dr. Chifundo Nkhoma',
    role: 'CTO, CreditPro Malawi',
    quote: 'The API-first architecture allowed us to integrate seamlessly with our existing systems. Highly recommended for digital lenders.',
    rating: 5,
    initials: 'CN',
    gradient: 'from-teal-500 to-cyan-600',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/50 to-surface-950" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-medium uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Trusted by Industry{' '}
            <span className="gradient-text">Leaders</span>
          </h2>
          <p className="text-surface-400 text-lg mt-4 max-w-2xl mx-auto">
            Hear from financial institutions using our platform
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8 lg:p-12 text-center"
              >
                <Quote className="w-10 h-10 text-primary-400/50 mx-auto mb-6" />
                <p className="text-lg lg:text-xl text-white leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-1 mb-4">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center text-white font-bold text-sm`}>
                    {testimonials[current].initials}
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">{testimonials[current].name}</p>
                    <p className="text-surface-400 text-sm">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <ChevronLeft className="w-5 h-5 text-surface-300" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? 'bg-primary-400 w-6' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/20 transition-all"
              >
                <ChevronRight className="w-5 h-5 text-surface-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
