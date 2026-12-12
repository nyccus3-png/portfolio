"use client";

import React from 'react';
import { useLang } from './language-provider';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const { t } = useLang();
  const pricing = t?.pricing ?? {};
  const plans: any[] = pricing?.plans ?? [];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-card/50" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
          {pricing?.title ?? 'Pricing'}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
          className="text-muted-foreground text-center mb-4 max-w-xl mx-auto">
          {pricing?.subtitle ?? ''}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15, duration: 0.5 }}
          className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {plans.map((plan: any, i: number) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
              className={`relative bg-card border rounded-lg p-6 transition-all duration-300 ${
                plan?.popular ? 'border-primary glow-purple scale-[1.02]' : 'border-border hover:border-primary/50'
              }`}>
              {plan?.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                  <Star className="w-3 h-3" /> Popular
                </div>
              )}
              <h3 className="font-display text-xl font-semibold mb-2 mt-2">{plan?.name ?? ''}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-gradient">{plan?.price ?? ''}</span>
                <span className="text-sm text-muted-foreground">{plan?.period ?? ''}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {(plan?.features ?? []).map((f: string, fi: number) => (
                  <li key={fi} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollTo('contact')}
                className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
                  plan?.popular
                    ? 'bg-primary text-primary-foreground hover:opacity-90 glow-purple'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}>
                {pricing?.cta ?? 'Get Started'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
