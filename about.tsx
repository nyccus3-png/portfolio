"use client";

import React from 'react';
import { useLang } from './language-provider';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Users, Briefcase, ThumbsUp, Clock } from 'lucide-react';

const statIcons = [Users, Briefcase, ThumbsUp, Clock];
const statValues = ['50+', '200+', '99%', '3+'];

export default function About() {
  const { t } = useLang();
  const about = t?.about ?? {};
  const stats = about?.stats ?? {};
  const statKeys = ['clients', 'projects', 'satisfaction', 'experience'];
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 sm:py-32" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center mb-4">
          {about?.title ?? 'About'}
        </motion.h2>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
          className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2, duration: 0.5 }}
            className="space-y-5">
            <p className="text-muted-foreground leading-relaxed">{about?.p1 ?? ''}</p>
            <p className="text-muted-foreground leading-relaxed">{about?.p2 ?? ''}</p>
            <p className="text-muted-foreground leading-relaxed">{about?.p3 ?? ''}</p>
            <div className="flex items-center gap-2 text-sm text-primary">
              <MapPin className="w-4 h-4" />
              <span>Tashkent, Uzbekistan</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-2 gap-4">
            {statKeys.map((key, i) => {
              const Icon = statIcons[i] ?? Users;
              return (
                <div key={key} className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">{statValues[i]}</div>
                  <div className="text-xs text-muted-foreground">{stats?.[key] ?? key}</div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
