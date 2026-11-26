import React from 'react';
import { motion } from 'framer-motion';
import Monogram from './Monogram';

export default function HeroComposition() {
  return (
    <div
      className="relative w-full max-w-lg mx-auto select-none"
      aria-label="Editorial geometric composition with AA monogram and colour swatches"
    >
      {/* Main Architectural Editorial Frame */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative rounded-[1.75rem] bg-softwhite border border-champagne p-6 sm:p-8 shadow-editorial overflow-hidden"
      >
        {/* Subtle mathematical coordinate grid */}
        <div className="absolute inset-0 bg-editorial-grid opacity-70 pointer-events-none" />

        {/* Top Editorial Meta Strip */}
        <div className="relative z-10 flex items-center justify-between border-b border-champagne pb-3.5 mb-6">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-taupe">
            FOLIO · EDITION 2026
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-burgundy" />
            <span className="w-2.5 h-2.5 rounded-full bg-rose-muted" />
            <span className="w-2.5 h-2.5 rounded-full bg-champagne-dark" />
          </div>
        </div>

        {/* Layered Collage Grid */}
        <div className="relative z-10 grid grid-cols-12 gap-4 items-stretch">
          {/* Left Vertical Editorial Swatch & Golden-Ratio Arc Card */}
          <div className="col-span-7 rounded-2xl bg-ivory border border-champagne p-5 flex flex-col justify-between min-h-[250px] relative overflow-hidden">
            {/* Abstract mathematical line drawing (Fibonacci / orbital curves) */}
            <svg
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto text-burgundy/80"
              aria-hidden="true"
            >
              <circle
                cx="110"
                cy="110"
                r="86"
                stroke="#C9A6A6"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="110"
                cy="110"
                r="58"
                stroke="#702F3B"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <path
                d="M24 110C24 62.5035 62.5035 24 110 24C157.496 24 196 62.5035 196 110"
                stroke="#702F3B"
                strokeWidth="1.6"
              />
              <path
                d="M52 168C84 128 136 92 184 68"
                stroke="#887C74"
                strokeWidth="1.1"
              />
              <line x1="110" y1="14" x2="110" y2="206" stroke="#E8DCCB" strokeWidth="1" />
              <line x1="14" y1="110" x2="206" y2="110" stroke="#E8DCCB" strokeWidth="1" />
              <circle cx="110" cy="24" r="3.5" fill="#702F3B" />
              <circle cx="168" cy="110" r="3" fill="#C9A6A6" />
            </svg>

            <div className="mt-3 pt-3 border-t border-champagne/80 flex items-center justify-between">
              <span className="font-serif italic text-base text-charcoal">
                Logic &amp; Aesthetics
              </span>
              <span className="font-mono text-[10px] text-taupe">φ 1.618</span>
            </div>
          </div>

          {/* Right Stacked Monogram & Swatch Cards */}
          <div className="col-span-5 flex flex-col gap-4">
            {/* Signature Monogram Tile */}
            <div className="rounded-2xl bg-burgundy text-softwhite p-4 flex flex-col items-center justify-center text-center flex-1 shadow-sm">
              <Monogram size="md" className="border-softwhite/30 shadow-md mb-2.5" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-champagne">
                Identity Mark
              </span>
            </div>

            {/* Muted Palette Swatch Card */}
            <div className="rounded-2xl bg-champagne-light border border-champagne p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-taupe mb-2">
                Curated Palette
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                <div className="h-7 rounded-md bg-burgundy" title="Deep Burgundy #702F3B" />
                <div className="h-7 rounded-md bg-rose-muted" title="Muted Rose #C9A6A6" />
                <div className="h-7 rounded-md bg-champagne" title="Champagne Beige #E8DCCB" />
                <div className="h-7 rounded-md bg-charcoal" title="Charcoal #252525" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Typographic Pill Strip */}
        <div className="relative z-10 mt-5 pt-4 border-t border-champagne flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {['Engineer', 'Researcher', 'Creative', 'Organiser'].map((pill) => (
              <span
                key={pill}
                className="px-2.5 py-1 rounded-full bg-ivory border border-champagne text-charcoal/80 font-medium text-[11px]"
              >
                {pill}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-burgundy font-medium">
            Nagpur, IN
          </span>
        </div>
      </motion.div>
    </div>
  );
}
