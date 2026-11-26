import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function ExperienceCard({ item, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="relative pl-8 sm:pl-10 pb-10 last:pb-0 group">
      {/* Vertical Timeline Line */}
      <div
        className="absolute left-[11px] top-2 bottom-0 w-px bg-champagne group-last:bg-transparent"
        aria-hidden="true"
      />

      {/* Timeline Marker */}
      <div
        className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
          expanded
            ? 'bg-burgundy border-burgundy'
            : 'bg-ivory border-burgundy/50 group-hover:border-burgundy'
        }`}
        aria-hidden="true"
      >
        <span
          className={`w-2 h-2 rounded-full ${
            expanded ? 'bg-softwhite' : 'bg-burgundy'
          }`}
        />
      </div>

      <article className="rounded-2xl bg-softwhite border border-champagne p-6 sm:p-7 shadow-editorial hover:shadow-editorial-hover transition-all">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-xs uppercase tracking-wider text-burgundy font-medium">
                {item.organization}
              </span>
              <span className="text-taupe">·</span>
              <span className="font-mono text-xs text-taupe">{item.type}</span>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-charcoal">
              {item.role}
            </h3>
          </div>

          <span className="font-mono text-xs bg-ivory border border-champagne text-charcoal/80 px-3 py-1.5 rounded-full">
            {item.period}
          </span>
        </div>

        <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">
          {item.summary}
        </p>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-champagne/80">
            <ul className="space-y-2 text-sm text-charcoal/85">
              {item.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-burgundy mt-2 shrink-0" />
                  <span className="leading-relaxed">{resp}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.focusAreas.map((area) => (
                <span
                  key={area}
                  className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-ivory border border-champagne text-taupe-dark"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-burgundy hover:text-burgundy-dark"
        >
          <span>{expanded ? 'Hide Details' : 'View Responsibilities & Focus'}</span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </article>
    </div>
  );
}
