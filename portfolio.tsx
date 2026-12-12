"use client";

import React from 'react';
import { useLang } from './language-provider';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink } from 'lucide-react';

const gradients = [
  'from-purple-600/20 to-blue-600/20',
  'from-blue-600/20 to-cyan-600/20',
  'from-pink-600/20 to-purple-600/20',
  'from-green-600/20 to-teal-600/20',
  'from-orange-600/20 to-red-600/20',
  'from-indigo-600/20 to-purple-600/20',
];

export default function Portfolio() {
  const { t } = useLang();
  const portfolio = t?.portfolio ?? {};
  const items: any[] = portfolio?.items ?? [];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="portfolio" className="py-24 sm:py-32" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
          {portfolio?.title ?? 'Portfolio'}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
          className="text-muted-foreground text-center mb-4 max-w-xl mx-auto">
          {portfolio?.subtitle ?? ''}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15, duration: 0.5 }}
          className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any, i: number) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300">
              <div className={`aspect-video bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}>
                <span className="text-4xl font-display font-bold text-white/20">0{i + 1}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold mb-2 flex items-center gap-2">
                  {item?.title ?? ''}
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground">{item?.desc ?? ''}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
