"use client";

import React from 'react';
import { useLang } from './language-provider';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, MapPin } from 'lucide-react';

export default function Testimonials() {
  const { t } = useLang();
  const testimonials = t?.testimonials ?? {};
  const items: any[] = testimonials?.items ?? [];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="testimonials" className="py-24 sm:py-32" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
          {testimonials?.title ?? 'Testimonials'}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
          className="text-muted-foreground text-center mb-4 max-w-xl mx-auto">
          {testimonials?.subtitle ?? ''}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15, duration: 0.5 }}
          className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item: any, i: number) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-all duration-300">
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{item?.text ?? ''}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                  {(item?.name ?? 'U')?.[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{item?.name ?? ''}</div>
                  <div className="text-xs text-muted-foreground">{item?.role ?? ''}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" /> {item?.location ?? ''}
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
