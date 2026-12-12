"use client";

import React, { useState } from 'react';
import { useLang } from './language-provider';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, CreditCard, ExternalLink } from 'lucide-react';

export default function Contact() {
  const { t } = useLang();
  const contact = t?.contact ?? {};
  const form = contact?.form ?? {};
  const [sent, setSent] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-card/50" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
          {contact?.title ?? 'Contact'}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
          className="text-muted-foreground text-center mb-4 max-w-xl mx-auto">
          {contact?.subtitle ?? ''}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15, duration: 0.5 }}
          className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid md:grid-cols-2 gap-12">
          <motion.form initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2, duration: 0.5 }}
            onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input type="text" placeholder={form?.name ?? 'Name'} required
                className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <input type="email" placeholder={form?.email ?? 'Email'} required
                className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <textarea placeholder={form?.message ?? 'Message'} rows={5} required
                className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none" />
            </div>
            <button type="submit"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all glow-purple">
              <Send className="w-4 h-4" />
              {form?.send ?? 'Send'}
            </button>
            {sent && <p className="text-green-400 text-sm">{form?.success ?? 'Sent!'}</p>}
          </motion.form>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3, duration: 0.5 }}
            className="space-y-8">
            <div>
              <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                {contact?.payment ?? 'Payments'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Payoneer', 'USDT (TRC-20)'].map((p) => (
                  <span key={p} className="px-4 py-2 rounded-lg bg-background border border-border text-sm text-muted-foreground">{p}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-primary" />
                {contact?.platforms ?? 'Platforms'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Fiverr', url: 'https://fiverr.com' },
                  { name: 'Bionluk', url: 'https://bionluk.com' },
                ].map((p) => (
                  <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-background border border-border text-sm text-primary hover:border-primary/50 transition-colors">
                    {p.name} →
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
