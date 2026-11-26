import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Sparkles, Award, Users, Layers } from 'lucide-react';
import Monogram from './Monogram';

function CardEditorialCover({ variant, heightClass, title }) {
  const heightStyles = {
    tall: 'min-h-[210px]',
    medium: 'min-h-[168px]',
    short: 'min-h-[132px]',
  };

  const hClass = heightStyles[heightClass] || heightStyles.medium;

  switch (variant) {
    case 'psybridge':
      return (
        <div
          className={`${hClass} w-full bg-gradient-to-br from-burgundy to-burgundy-dark text-softwhite p-5 flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full border border-softwhite/15" />
          <div className="absolute right-4 bottom-4 w-16 h-16 rounded-full border border-rose-muted/30" />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne">
              5 Modules · Clinical UI
            </span>
            <Layers className="w-4 h-4 text-rose-muted" />
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold tracking-tight">PsyBridge</p>
            <p className="text-xs text-champagne/90 mt-1">
              MBTI · PHQ-9 · GAD-7 · GMHAT · Digit Span
            </p>
          </div>
        </div>
      );

    case 'wayfind':
      return (
        <div
          className={`${hClass} w-full bg-champagne-light border-b border-champagne p-5 flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-burgundy">
              Recruitment Platform
            </span>
            <span className="w-2 h-2 rounded-full bg-burgundy" />
          </div>
          <div className="my-2 space-y-1.5">
            <div className="h-2 w-2/3 rounded-full bg-burgundy/25" />
            <div className="h-2 w-1/2 rounded-full bg-taupe/25" />
            <div className="h-2 w-3/4 rounded-full bg-rose-muted/40" />
          </div>
          <p className="font-serif text-xl font-semibold text-charcoal">Wayfind Careers</p>
        </div>
      );

    case 'journal':
      return (
        <div
          className={`${hClass} w-full bg-ivory border-b border-champagne p-5 flex flex-col justify-between paper-texture`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-burgundy">
              IJACECT · Vol. 14
            </span>
            <BookOpen className="w-4 h-4 text-burgundy" />
          </div>
          <blockquote className="font-serif italic text-lg text-charcoal leading-snug mt-3">
            &ldquo;AI-Augmented Mental Health Assessments for Personalized Therapy&rdquo;
          </blockquote>
        </div>
      );

    case 'arxiv-card':
      return (
        <div
          className={`${hClass} w-full bg-softwhite border-b border-champagne p-5 flex flex-col justify-between bg-editorial-grid`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-taupe">
            arXiv:2606.23673
          </span>
          <div className="my-2">
            <p className="font-serif text-xl font-semibold text-charcoal leading-snug">
              Hybrid Intelligent Framework for Multi-Dimensional Assessment
            </p>
          </div>
          <span className="font-mono text-[11px] text-burgundy">Decision Support · XAI</span>
        </div>
      );

    case 'editorial-rose':
      return (
        <div
          className={`${hClass} w-full bg-rose-soft/60 border-b border-rose-muted/40 p-5 flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy">
              Visual Curation
            </span>
            <Sparkles className="w-4 h-4 text-burgundy" />
          </div>
          <div>
            <p className="font-serif italic text-2xl font-semibold text-charcoal">
              That Girl Edit Co.
            </p>
            <p className="text-xs text-charcoal/75 mt-1">
              Moodboards · Colour Harmonies · Editorial Aesthetics
            </p>
          </div>
        </div>
      );

    case 'champagne-crest':
      return (
        <div
          className={`${hClass} w-full bg-champagne border-b border-champagne-dark p-5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-burgundy">
              1st Prize · 2025
            </span>
            <Award className="w-4 h-4 text-burgundy" />
          </div>
          <p className="font-serif text-xl font-semibold text-charcoal">
            EXPO 2.0 Startup Pitch
          </p>
        </div>
      );

    case 'monogram-grid':
      return (
        <div
          className={`${hClass} w-full bg-ivory border-b border-champagne p-5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-taupe">
              Technical Debate
            </span>
            <Users className="w-4 h-4 text-burgundy" />
          </div>
          <div>
            <p className="font-serif text-xl font-semibold text-charcoal">ConvoSphere 2025</p>
            <p className="font-mono text-[11px] text-burgundy mt-1">
              3 Rounds · Student Coordinator
            </p>
          </div>
        </div>
      );

    case 'line-art':
      return (
        <div
          className={`${hClass} w-full bg-softwhite border-b border-champagne p-5 flex flex-col justify-between relative overflow-hidden`}
        >
          <svg
            viewBox="0 0 180 70"
            fill="none"
            className="w-full h-14 text-burgundy/70"
            aria-hidden="true"
          >
            <path
              d="M8 55 C 45 10, 85 10, 115 48 C 135 68, 158 22, 174 16"
              stroke="#702F3B"
              strokeWidth="1.5"
              fill="none"
            />
            <circle cx="85" cy="24" r="14" stroke="#C9A6A6" strokeWidth="1.2" />
          </svg>
          <p className="font-serif italic text-lg text-charcoal">Line Studies &amp; Typography</p>
        </div>
      );

    case 'loading-teaser':
      return (
        <div
          className={`${hClass} w-full bg-ivory border-b border-champagne p-5 flex flex-col justify-between bg-editorial-grid`}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-burgundy animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-rose-muted animate-pulse [animation-delay:200ms]" />
            <span className="w-2 h-2 rounded-full bg-champagne-dark animate-pulse [animation-delay:400ms]" />
          </div>
          <div>
            <p className="font-serif italic text-xl text-charcoal">Something New Is Loading...</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-burgundy mt-1">
              In Development
            </p>
          </div>
        </div>
      );

    default:
      return (
        <div
          className={`${hClass} w-full bg-champagne-light/70 border-b border-champagne p-5 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between">
            <Monogram size="sm" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-taupe">
              Curated Note
            </span>
          </div>
          <p className="font-serif text-lg font-semibold text-charcoal line-clamp-2 mt-2">
            {title}
          </p>
        </div>
      );
  }
}

export default function DiscoverCard({ item }) {
  const cardInner = (
    <article className="group rounded-pin bg-softwhite border border-champagne overflow-hidden shadow-editorial hover:shadow-editorial-hover transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <CardEditorialCover
        variant={item.visualVariant}
        heightClass={item.heightClass}
        title={item.title}
      />

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy font-medium">
            {item.tag}
          </span>
          <span className="w-7 h-7 rounded-full bg-ivory border border-champagne flex items-center justify-center text-charcoal/70 group-hover:bg-burgundy group-hover:text-softwhite group-hover:border-burgundy transition-colors shrink-0">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-charcoal leading-snug group-hover:text-burgundy transition-colors">
          {item.title}
        </h3>

        <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
          {item.description}
        </p>

        <div className="mt-4 pt-3 border-t border-champagne/70 flex items-center justify-between gap-2 text-[11px] font-mono text-taupe">
          <span>{item.meta}</span>
          {item.date && <span>{item.date}</span>}
        </div>
      </div>
    </article>
  );

  if (item.destinationType === 'route') {
    return (
      <Link
        to={item.destination}
        className="block focus-visible:outline-burgundy rounded-pin"
        aria-label={`Open ${item.title} case study`}
      >
        {cardInner}
      </Link>
    );
  }

  if (item.destinationType === 'external') {
    return (
      <a
        href={item.destination}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus-visible:outline-burgundy rounded-pin"
        aria-label={`Open ${item.title} in a new tab`}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <a
      href={item.destination}
      className="block focus-visible:outline-burgundy rounded-pin"
      aria-label={`Jump to ${item.title}`}
    >
      {cardInner}
    </a>
  );
}
