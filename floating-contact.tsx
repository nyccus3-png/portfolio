"use client";

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'Telegram', icon: '✈️', url: 'https://t.me/', color: 'bg-blue-500' },
  { name: 'WhatsApp', icon: '💬', url: 'https://wa.me/', color: 'bg-green-500' },
];

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && links.map((l, i) => (
          <motion.a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium shadow-lg ${l.color} hover:opacity-90 transition-opacity`}>
            <span>{l.icon}</span> {l.name}
          </motion.a>
        ))}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg glow-purple hover:opacity-90 transition-all">
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
