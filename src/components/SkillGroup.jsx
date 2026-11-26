import React from 'react';

export default function SkillGroup({ group }) {
  return (
    <article
      className={`rounded-3xl border p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
        group.featured
          ? 'bg-softwhite border-burgundy/25 shadow-editorial'
          : 'bg-softwhite/90 border-champagne shadow-sm hover:shadow-editorial'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full ${
              group.featured
                ? 'bg-burgundy/10 text-burgundy font-medium'
                : 'bg-ivory text-taupe border border-champagne'
            }`}
          >
            {group.tag}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-semibold text-charcoal mb-4">
          {group.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-full text-xs sm:text-[13px] bg-ivory border border-champagne text-charcoal/85 hover:border-burgundy/40 hover:text-burgundy transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
