"use client";

import React from 'react';
import { useLang } from './language-provider';
import { MapPin } from 'lucide-react';

export default function Footer() {
  const { t } = useLang();
  const footer = t?.footer ?? {};

  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="font-display font-bold text-lg mb-1">
              <span className="text-gradient">Lazizbek Zakirov</span>
            </div>
            <p className="text-sm text-muted-foreground">{footer?.tagline ?? ''}</p>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-2">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              {footer?.location ?? 'Tashkent, Uzbekistan'}
            </div>
            <p className="text-xs text-muted-foreground">{footer?.rights ?? ''}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
