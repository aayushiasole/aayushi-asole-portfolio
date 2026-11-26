import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Layers, Compass, Sparkles } from 'lucide-react';

function UpcomingTeaserCard({ project }) {
  return (
    <article className="rounded-3xl bg-softwhite border border-champagne shadow-editorial overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Left Abstract Browser Window & Loading Illustration */}
      <div className="lg:col-span-6 bg-ivory bg-editorial-grid p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-champagne relative overflow-hidden">
        {/* Abstract Browser Frame */}
        <div className="rounded-2xl bg-softwhite border border-champagne shadow-sm overflow-hidden">
          <div className="px-4 py-3 bg-champagne-light/70 border-b border-champagne flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-burgundy/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-rose-muted" />
              <span className="w-2.5 h-2.5 rounded-full bg-champagne-dark" />
            </div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-taupe">
              work-in-progress · preview
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[220px] relative">
            {/* Decorative geometric arcs */}
            <svg
              viewBox="0 0 240 120"
              fill="none"
              className="w-48 h-24 mb-4"
              aria-hidden="true"
            >
              <circle cx="120" cy="60" r="46" stroke="#E8DCCB" strokeWidth="1.2" />
              <circle
                cx="120"
                cy="60"
                r="32"
                stroke="#C9A6A6"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <path
                d="M74 60C74 34.5949 94.5949 14 120 14"
                stroke="#702F3B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            {/* Decorative Subtle Loading Dots */}
            <div className="flex items-center gap-2 mb-3" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-burgundy animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2.5 h-2.5 rounded-full bg-rose-muted animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2.5 h-2.5 rounded-full bg-champagne-dark animate-bounce" />
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.2em] text-burgundy">
              {project.teaserFooterText}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs font-mono text-taupe">
          <span>PROJECT {project.number}</span>
          <span>CREATIVE FRONTEND EXPLORATION</span>
        </div>
      </div>

      {/* Right Editorial Narrative */}
      <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="font-mono text-xs font-medium text-burgundy bg-burgundy/10 px-3 py-1 rounded-full">
              {project.number}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-burgundy border border-burgundy/25 bg-ivory px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              {project.teaserStatusLabel}
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.16em] text-taupe mb-2">
            {project.category}
          </p>

          <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
            {project.teaserHeadline}
          </h3>

          <p className="font-serif italic text-xl text-burgundy mt-1.5">
            {project.teaserSubheadline}
          </p>

          <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
            {project.teaserDescription}
          </p>
        </div>

        <div className="mt-8 pt-5 border-t border-champagne flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-taupe">
            {project.teaserFooterText}
          </span>
          <span className="text-xs text-taupe italic">
            Case study will publish upon release
          </span>
        </div>
      </div>
    </article>
  );
}

export default function ProjectCard({ project }) {
  if (project.isUpcoming) {
    return <UpcomingTeaserCard project={project} />;
  }

  const isPsyBridge = project.id === 'psybridge';
  const visibleModules = isPsyBridge
    ? project.assessmentModules.filter((m) => m.showPublicDemo)
    : [];

  return (
    <article className="rounded-3xl bg-softwhite border border-champagne shadow-editorial hover:shadow-editorial-hover transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Editorial Architectural Preview Column */}
      <div
        className={`lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-champagne relative overflow-hidden ${
          isPsyBridge
            ? 'bg-gradient-to-br from-burgundy via-burgundy to-burgundy-dark text-softwhite'
            : 'bg-champagne-light/70 text-charcoal'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-xs uppercase tracking-[0.18em] ${
              isPsyBridge ? 'text-champagne' : 'text-burgundy'
            }`}
          >
            PROJECT {project.number} · {project.shortCategory}
          </span>
          {isPsyBridge ? (
            <Layers className="w-5 h-5 text-rose-muted" />
          ) : (
            <Compass className="w-5 h-5 text-burgundy" />
          )}
        </div>

        {/* Structured Interface Wireframe Preview */}
        {isPsyBridge ? (
          <div className="my-7 rounded-2xl bg-softwhite/10 backdrop-blur-sm border border-softwhite/15 p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-softwhite/15">
              <span className="font-mono text-[11px] uppercase tracking-wider text-champagne">
                Assessment Suite Architecture
              </span>
              <span className="font-mono text-[11px] text-rose-muted">5 Modules</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.assessmentModules.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-xl bg-softwhite/10 border border-softwhite/10 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-medium text-softwhite">{mod.name}</p>
                    <p className="font-mono text-[10px] text-champagne/80 mt-0.5">
                      {mod.showPublicDemo ? 'Public Demo Active' : 'Refinement in Progress'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="my-7 rounded-2xl bg-softwhite border border-champagne p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-champagne">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-burgundy" />
                <span className="w-2.5 h-2.5 rounded-full bg-rose-muted" />
                <span className="w-2.5 h-2.5 rounded-full bg-champagne-dark" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-taupe">
                Desktop &amp; Mobile Architecture
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 rounded-xl bg-ivory border border-champagne p-3.5 space-y-2">
                <div className="h-2.5 w-1/2 rounded bg-burgundy/30" />
                <div className="h-2 w-full rounded bg-taupe/20" />
                <div className="h-2 w-4/5 rounded bg-taupe/20" />
                <div className="pt-2 flex gap-2">
                  <span className="px-2 py-0.5 rounded bg-burgundy/10 text-burgundy font-mono text-[10px]">
                    Opportunities
                  </span>
                  <span className="px-2 py-0.5 rounded bg-champagne text-charcoal font-mono text-[10px]">
                    Navigation
                  </span>
                </div>
              </div>
              <div className="col-span-1 rounded-xl bg-ivory border border-champagne p-3 flex flex-col justify-between">
                <span className="font-mono text-[9px] uppercase text-taupe">Mobile View</span>
                <div className="space-y-1.5 my-2">
                  <div className="h-1.5 w-full rounded bg-burgundy/25" />
                  <div className="h-1.5 w-3/4 rounded bg-rose-muted/50" />
                  <div className="h-1.5 w-5/6 rounded bg-taupe/20" />
                </div>
                <span className="font-mono text-[9px] text-burgundy">Responsive</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className={`font-mono text-[11px] px-2.5 py-1 rounded-full ${
                isPsyBridge
                  ? 'bg-softwhite/10 text-champagne border border-softwhite/15'
                  : 'bg-softwhite text-charcoal/80 border border-champagne'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Editorial Content & Case Study Link Column */}
      <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-mono text-xs px-3 py-1 rounded-full bg-burgundy/10 text-burgundy font-medium">
              {project.status}
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.16em] text-taupe mb-2">
            {project.category}
          </p>

          <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
            {project.title}
          </h3>

          <p className="font-serif italic text-lg text-taupe-dark mt-1">
            {project.subtitle}
          </p>

          <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
            {project.summary}
          </p>

          {/* Direct Demo Links for PsyBridge Modules */}
          {isPsyBridge && visibleModules.length > 0 && (
            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-taupe mb-2">
                Public Live Demonstrations
              </p>
              <div className="flex flex-wrap gap-2">
                {visibleModules.map((mod) => (
                  <a
                    key={mod.id}
                    href={mod.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-ivory border border-champagne text-charcoal hover:border-burgundy hover:text-burgundy transition-colors"
                  >
                    <span>{mod.name.replace(' Assessment', '').replace(' Screening', '')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 pt-5 border-t border-champagne flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy text-softwhite text-sm font-medium hover:bg-burgundy-dark transition-colors shadow-sm"
          >
            <span>Explore Case Study</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Conditional Live URL vs Deployment Pending Label for Wayfind Careers */}
          {!isPsyBridge && (
            <>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-burgundy text-burgundy text-sm font-medium hover:bg-burgundy hover:text-softwhite transition-colors"
                >
                  <span>View Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="font-mono text-xs uppercase tracking-wider text-taupe bg-ivory border border-champagne px-3.5 py-2 rounded-full">
                  {project.deploymentStatusLabel}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
