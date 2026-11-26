import React from 'react';

export default function SectionHeader({
  number,
  eyebrow,
  heading,
  subheading,
  align = 'left',
}) {
  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl mb-12 ${alignmentClasses}`}>
      <div className="inline-flex items-center gap-2.5 mb-3">
        {number && (
          <span className="font-mono text-xs font-medium text-burgundy bg-burgundy/10 px-2.5 py-0.5 rounded-full">
            {number}
          </span>
        )}
        {eyebrow && (
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-taupe">
            {eyebrow}
          </span>
        )}
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-charcoal leading-[1.15] tracking-tight">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3.5 text-base sm:text-lg text-charcoal/75 leading-relaxed max-w-2xl">
          {subheading}
        </p>
      )}
    </div>
  );
}
