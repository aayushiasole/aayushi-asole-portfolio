import React, { useState } from 'react';
import { Columns, Eye } from 'lucide-react';

/**
 * Hidden component prepared for future PsyBridge frontend improvements.
 * Remains completely hidden until `redesignConfig.enabled` is set to `true`
 * and verified original/redesigned screenshots and design details are supplied.
 */
export default function PsyBridgeRedesignComparison({ redesignConfig }) {
  const [activeView, setActiveView] = useState('split');

  if (!redesignConfig || !redesignConfig.enabled) {
    return null;
  }

  return (
    <section
      aria-labelledby="psybridge-redesign-heading"
      className="mt-14 rounded-3xl bg-softwhite border border-champagne p-7 sm:p-10 shadow-editorial"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-champagne">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy">
            Interface Evolution
          </span>
          <h3
            id="psybridge-redesign-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1"
          >
            PsyBridge Frontend Redesign Comparison
          </h3>
        </div>

        <div className="inline-flex rounded-full bg-ivory border border-champagne p-1">
          <button
            type="button"
            onClick={() => setActiveView('split')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeView === 'split'
                ? 'bg-burgundy text-softwhite'
                : 'text-charcoal/80 hover:text-burgundy'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Side-by-Side</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('redesigned')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeView === 'redesigned'
                ? 'bg-burgundy text-softwhite'
                : 'text-charcoal/80 hover:text-burgundy'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Updated UI</span>
          </button>
        </div>
      </div>

      {/* Screenshot Comparison Grid */}
      {(redesignConfig.originalScreenshots?.length > 0 ||
        redesignConfig.redesignedScreenshots?.length > 0) && (
        <div
          className={`mt-6 grid gap-6 ${
            activeView === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {activeView === 'split' &&
            redesignConfig.originalScreenshots.map((src, idx) => (
              <figure
                key={`orig-${idx}`}
                className="rounded-2xl bg-ivory border border-champagne p-4"
              >
                <img
                  src={src}
                  alt={`Original PsyBridge interface ${idx + 1}`}
                  className="w-full rounded-xl object-cover"
                />
                <figcaption className="mt-2 font-mono text-xs text-taupe">
                  Original Interface
                </figcaption>
              </figure>
            ))}

          {redesignConfig.redesignedScreenshots.map((src, idx) => (
            <figure
              key={`new-${idx}`}
              className="rounded-2xl bg-ivory border border-burgundy/25 p-4"
            >
              <img
                src={src}
                alt={`Redesigned PsyBridge interface ${idx + 1}`}
                className="w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 font-mono text-xs text-burgundy">
                Redesigned Interface
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Design System & Accessibility Improvements */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-charcoal/80">
        {redesignConfig.designRationale && (
          <div className="rounded-2xl bg-ivory p-5 border border-champagne">
            <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">
              Design Rationale
            </h4>
            <p className="leading-relaxed">{redesignConfig.designRationale}</p>
          </div>
        )}

        {redesignConfig.updatedTypography && (
          <div className="rounded-2xl bg-ivory p-5 border border-champagne">
            <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">
              Updated Typography &amp; Palette
            </h4>
            <p className="leading-relaxed">{redesignConfig.updatedTypography}</p>
          </div>
        )}
      </div>
    </section>
  );
}
