import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  Layers,
  Info,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { publicationsData } from '../data/research';
import PsyBridgeRedesignComparison from '../components/PsyBridgeRedesignComparison';

export default function ProjectCaseStudy() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  const project = projectsData.find((p) => p.slug === slug && !p.isUpcoming);

  if (!project) {
    return <Navigate to="/#work" replace />;
  }

  const isPsyBridge = project.id === 'psybridge';
  const associatedPublications = isPsyBridge
    ? publicationsData.filter((pub) => project.associatedResearchIds?.includes(pub.id))
    : [];

  return (
    <main className="py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-burgundy hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Selected Work</span>
        </Link>

        {/* Editorial Case Study Header */}
        <header className="rounded-[2rem] bg-softwhite border border-champagne p-7 sm:p-11 shadow-editorial">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs font-medium bg-burgundy text-softwhite px-3 py-1 rounded-full">
              PROJECT {project.number}
            </span>
            <span className="font-mono text-xs bg-ivory border border-champagne text-burgundy px-3 py-1 rounded-full">
              {project.status}
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-taupe mb-2">
            {project.category}
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
            {project.title}
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-charcoal/80 mt-2">
            {project.subtitle}
          </p>

          <p className="mt-5 text-base sm:text-lg text-charcoal/80 leading-relaxed">
            {project.caseStudy.overview}
          </p>

          {/* Technologies */}
          <div className="mt-6 pt-6 border-t border-champagne flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3 py-1 rounded-full bg-ivory border border-champagne text-charcoal/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {!isPsyBridge && (
              <div>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy text-softwhite text-sm font-medium hover:bg-burgundy-dark transition-colors"
                  >
                    <span>View Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs uppercase tracking-wider text-taupe bg-ivory border border-champagne px-4 py-2 rounded-full">
                    {project.deploymentStatusLabel}
                  </span>
                )}
              </div>
            )}
          </div>
        </header>

        {/* PSYBRIDGE SPECIFIC CASE STUDY SECTIONS */}
        {isPsyBridge && (
          <div className="mt-10 space-y-10">
            {/* Scope & Clinical Boundary Clarification */}
            <div className="rounded-2xl bg-champagne-light/70 border border-champagne-dark p-5 flex items-start gap-3.5 text-sm text-charcoal/85">
              <Info className="w-5 h-5 text-burgundy shrink-0 mt-0.5" />
              <p className="leading-relaxed">{project.caseStudy.disclaimer}</p>
            </div>

            {/* Assessment Modules & Live Demonstrations */}
            <section className="rounded-3xl bg-softwhite border border-champagne p-7 sm:p-10 shadow-editorial">
              <div className="flex items-center gap-2.5 mb-2">
                <Layers className="w-5 h-5 text-burgundy" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy">
                  Platform Architecture · 5 Integrated Modules
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                Assessment Modules &amp; Live Demonstrations
              </h2>
              <p className="mt-2 text-sm sm:text-base text-charcoal/75">
                Four assessment modules are publicly accessible as live interactive demonstrations.
                The Digit Span Memory Test is part of the implemented platform and is currently
                undergoing visual interface refinement.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                {project.assessmentModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="rounded-2xl bg-ivory border border-champagne p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] text-burgundy font-medium">
                          {mod.code}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            mod.showPublicDemo
                              ? 'bg-burgundy/10 text-burgundy'
                              : 'bg-champagne text-charcoal/75'
                          }`}
                        >
                          {mod.statusLabel}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-charcoal">
                        {mod.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-charcoal/75 leading-relaxed">
                        {mod.focus}
                      </p>
                    </div>

                    {mod.showPublicDemo && (
                      <div className="mt-4 pt-3 border-t border-champagne">
                        <a
                          href={mod.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:underline"
                        >
                          <span>Open Live Demonstration</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Problem Statement, Intended Users & Objectives */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  Problem Statement
                </h2>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {project.caseStudy.problemStatement}
                </p>

                <h3 className="font-serif text-2xl font-semibold text-charcoal mt-6 mb-2">
                  Intended Users
                </h3>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {project.caseStudy.intendedUsers}
                </p>
              </div>

              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  Project Objectives
                </h2>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {project.caseStudy.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-burgundy mt-0.5 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* User Requirements & Implemented Features */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  User Requirements
                </h2>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {project.caseStudy.userRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-burgundy mt-2 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  Implemented Features
                </h2>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {project.implementedFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-burgundy mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Visual Design, UX & Assessment Workflows */}
            <section className="rounded-3xl bg-softwhite border border-champagne p-7 sm:p-10 shadow-editorial space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                    Visual Design Approach
                  </h2>
                  <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                    {project.caseStudy.visualDesignApproach}
                  </p>
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                    User Experience
                  </h2>
                  <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                    {project.caseStudy.userExperience}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-champagne">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                  Assessment Workflows
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {project.caseStudy.assessmentWorkflows.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-ivory border border-champagne p-4"
                    >
                      <span className="font-mono text-xs text-burgundy font-medium">
                        STEP 0{idx + 1}
                      </span>
                      <p className="mt-1.5 text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Architecture, Technical Implementation & Privacy */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Application Architecture
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.applicationArchitecture}
                </p>
              </div>

              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Technical Implementation
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.technicalImplementation}
                </p>
              </div>

              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-burgundy" />
                  <h2 className="font-serif text-2xl font-semibold text-charcoal">
                    Privacy Considerations
                  </h2>
                </div>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.privacyConsiderations}
                </p>
              </div>
            </section>

            {/* Challenges & Learnings */}
            <section className="rounded-3xl bg-ivory border border-champagne p-7 sm:p-9">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                Challenges &amp; Learnings
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                {project.caseStudy.challengesAndLearnings}
              </p>
            </section>

            {/* Associated Research Publications */}
            <section className="rounded-3xl bg-softwhite border border-champagne p-7 sm:p-10 shadow-editorial">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy">
                    Research Connections
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                    Associated Research Publications
                  </h2>
                </div>
                <Link
                  to="/#research"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-burgundy text-softwhite text-xs font-medium hover:bg-burgundy-dark transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>View Associated Research</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {associatedPublications.map((pub) => (
                  <div
                    key={pub.id}
                    className="rounded-2xl bg-ivory border border-champagne p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-burgundy">
                        {pub.publicationType} · {pub.date}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-charcoal mt-1.5">
                        {pub.title}
                      </h3>
                      <p className="font-mono text-xs text-taupe mt-2">
                        {pub.identifierLabel}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-champagne">
                      <a
                        href={pub.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:underline"
                      >
                        <span>{pub.secondaryButtonLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Hidden Future Frontend Redesign Component */}
            <PsyBridgeRedesignComparison redesignConfig={project.futureRedesign} />
          </div>
        )}

        {/* WAYFIND CAREERS SPECIFIC CASE STUDY SECTIONS */}
        {!isPsyBridge && (
          <div className="mt-10 space-y-8">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  Business Objectives
                </h2>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {project.caseStudy.businessObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-burgundy mt-0.5 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="font-serif text-2xl font-semibold text-charcoal mt-6 mb-2">
                  Target Audience
                </h3>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.targetAudience}
                </p>
              </div>

              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  Implemented Features
                </h2>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {project.caseStudy.implementedFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-burgundy mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-3xl bg-softwhite border border-champagne p-7 sm:p-10 shadow-editorial grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Visual Design
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.visualDesign}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Design Approach
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.designApproach}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Information Architecture
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.informationArchitecture}
                </p>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Desktop Layouts
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.desktopLayouts}
                </p>
              </div>

              <div className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Mobile Layouts
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.mobileLayouts}
                </p>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-ivory border border-champagne p-7">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Development Approach
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.developmentApproach}
                </p>
              </div>

              <div className="rounded-3xl bg-ivory border border-champagne p-7">
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  Design Decisions
                </h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  {project.caseStudy.designDecisions}
                </p>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
