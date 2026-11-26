import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  ArrowUpRight,
} from 'lucide-react';

export default function PublicationCard({ publication }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(publication.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = publication.citation;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <article className="rounded-3xl bg-softwhite border border-champagne shadow-editorial overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Typographic Editorial Cover (No fabricated journal cover images) */}
      <div
        className={`lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-champagne ${
          publication.isPreprint
            ? 'bg-ivory bg-editorial-grid'
            : 'bg-champagne-light/80 paper-texture'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.16em] px-3 py-1 rounded-full font-medium ${
                publication.isPreprint
                  ? 'bg-charcoal text-softwhite'
                  : 'bg-burgundy text-softwhite'
              }`}
            >
              {publication.publicationType}
            </span>
            <span className="font-mono text-xs text-taupe">{publication.number}</span>
          </div>

          <p className="font-serif italic text-xl text-charcoal leading-snug mt-4">
            {publication.venue}
          </p>

          {publication.volumeInfo && (
            <p className="mt-2 text-xs text-charcoal/75 leading-relaxed">
              {publication.volumeInfo}
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-champagne space-y-1.5">
          <p className="font-mono text-xs text-burgundy font-medium">
            {publication.identifierLabel}
          </p>
          <p className="font-mono text-xs text-taupe">
            {publication.isPreprint ? 'Submitted: ' : 'Published: '}
            {publication.date}
          </p>
          <p className="font-mono text-xs text-charcoal/80">
            Role: <span className="font-medium text-burgundy">{publication.authorPosition}</span>
          </p>
        </div>
      </div>

      {/* Main Publication Metadata & Actions */}
      <div className="lg:col-span-8 p-6 sm:p-9 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal leading-snug">
            {publication.title}
          </h3>

          {/* Authors with Aayushi's Name Highlighted */}
          <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
            <span className="font-mono text-xs uppercase tracking-wider text-taupe mr-2">
              Authors:
            </span>
            {publication.authors.map((author, index) => {
              const isAayushi = publication.highlightedAuthors.includes(author);
              return (
                <React.Fragment key={author}>
                  <span
                    className={
                      isAayushi
                        ? 'font-semibold text-burgundy underline decoration-rose-muted decoration-2 underline-offset-4'
                        : 'text-charcoal/85'
                    }
                  >
                    {author}
                  </span>
                  {index < publication.authors.length - 1 ? ', ' : ''}
                </React.Fragment>
              );
            })}
          </p>

          {/* Expandable Research Overview */}
          <div className="mt-4">
            <p
              className={`text-sm sm:text-base text-charcoal/80 leading-relaxed ${
                expanded ? '' : 'line-clamp-3'
              }`}
            >
              {publication.overview}
            </p>

            {publication.methodologicalNote && expanded && (
              <p className="mt-3 text-xs text-taupe-dark bg-ivory border border-champagne rounded-xl p-3">
                {publication.methodologicalNote}
              </p>
            )}

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="mt-2 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-burgundy hover:text-burgundy-dark"
            >
              <span>{expanded ? 'Show Less' : 'Expand Research Summary'}</span>
              {expanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Research Topic Pills */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {publication.topics.map((topic) => (
              <span
                key={topic}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-ivory border border-champagne text-charcoal/80"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Publication Links & Copy Citation */}
        <div className="mt-7 pt-5 border-t border-champagne flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={publication.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-burgundy text-softwhite text-xs sm:text-sm font-medium hover:bg-burgundy-dark transition-colors"
            >
              <span>{publication.primaryButtonLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={publication.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory border border-champagne text-charcoal text-xs sm:text-sm font-medium hover:border-burgundy hover:text-burgundy transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{publication.secondaryButtonLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-softwhite border border-champagne text-charcoal text-xs sm:text-sm font-medium hover:border-burgundy hover:text-burgundy transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-burgundy" />
                  <span className="text-burgundy">Citation Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
          </div>

          {publication.associatedProjectSlug && (
            <Link
              to={`/work/${publication.associatedProjectSlug}`}
              className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-burgundy hover:underline"
            >
              <span>Related Project: PsyBridge</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
