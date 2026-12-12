"use client";

import React from 'react';
import { useLang } from './language-provider';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, Image as ImageIcon, Palette, PenTool, Instagram, TrendingUp } from 'lucide-react';

const serviceIcons = [Sparkles, ImageIcon, Palette, PenTool, Instagram, TrendingUp];

export default function Services() {
  const { t } = useLang();
  const services = t?.services ?? {};
  const items: any[] = services?.items ?? [];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 sm:py-32 bg-card/50" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
          {services?.title ?? 'Services'}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
          className="text-muted-foreground text-center mb-4 max-w-xl mx-auto">
          {services?.subtitle ?? ''}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15, duration: 0.5 }}
          className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any, i: number) => {
            const Icon = serviceIcons[i] ?? Sparkles;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-[0_0_30px_hsl(262_83%_58%/0.1)] transition-all duration-300 group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item?.title ?? ''}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item?.desc ?? ''}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
