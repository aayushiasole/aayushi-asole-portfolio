import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  BookOpen,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Award,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle2,
} from 'lucide-react';

import { profileData } from '../data/profile';
import { discoverCategories, discoverItems } from '../data/discover';
import { projectsData } from '../data/projects';
import { publicationsData, researchInterests } from '../data/research';
import { experienceData } from '../data/experience';
import { skillGroupsData } from '../data/skills';
import { educationData } from '../data/education';
import {
  achievementsData,
  leadershipData,
  beyondWorkData,
} from '../data/achievementsAndLeadership';

import SectionHeader from '../components/SectionHeader';
import HeroComposition from '../components/HeroComposition';
import DiscoverCard from '../components/DiscoverCard';
import ProjectCard from '../components/ProjectCard';
import PublicationCard from '../components/PublicationCard';
import ExperienceCard from '../components/ExperienceCard';
import SkillGroup from '../components/SkillGroup';

export default function HomePage() {
  const location = useLocation();

  // State for Pinterest-inspired Discover category filter
  const [selectedDiscoverCategory, setSelectedDiscoverCategory] = useState('All');

  // State for Research topic filter
  const [selectedResearchTopic, setSelectedResearchTopic] = useState('All');

  // State for Leadership expandable cards
  const [expandedLeadership, setExpandedLeadership] = useState({
    'convosphere-2025': true,
  });

  // State for interactive Contact form (mailto handoff, no backend required)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Handle hash scrolling when navigating back from a case study page
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  const filteredDiscoverItems =
    selectedDiscoverCategory === 'All'
      ? discoverItems
      : discoverItems.filter((item) => item.category === selectedDiscoverCategory);

  const filteredPublications =
    selectedResearchTopic === 'All'
      ? publicationsData
      : publicationsData.filter((pub) => pub.topics.includes(selectedResearchTopic));

  const toggleLeadershipCard = (id) => {
    setExpandedLeadership((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subjectLine = encodeURIComponent(
      contactForm.subject || `Portfolio Inquiry from ${contactForm.name}`
    );
    const bodyText = encodeURIComponent(
      `Name: ${contactForm.name}
Email: ${contactForm.email}

${contactForm.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subjectLine}&body=${bodyText}`;
    setContactSubmitted(true);
  };

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-champagne/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-burgundy font-medium mb-4">
                {profileData.hero.label}
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold text-charcoal leading-[1.05] tracking-tight">
                {profileData.hero.headline}
              </h1>

              <p className="font-serif italic text-2xl sm:text-3xl text-charcoal/90 mt-3 leading-snug">
                {profileData.hero.supportingHeadline}
              </p>

              <p className="mt-5 text-base sm:text-lg text-charcoal/75 leading-relaxed max-w-2xl">
                {profileData.hero.description}
              </p>

              {/* Primary Calls to Action */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy text-softwhite text-sm font-medium hover:bg-burgundy-dark transition-colors shadow-sm"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#research"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-softwhite border border-champagne-dark text-charcoal text-sm font-medium hover:border-burgundy hover:text-burgundy transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-burgundy" />
                  <span>View Research</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-burgundy hover:bg-burgundy/10 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Let&apos;s Connect</span>
                </a>
              </div>

              {/* Social Links Row */}
              <div className="mt-8 pt-6 border-t border-champagne flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider text-taupe">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-burgundy transition-colors"
                >
                  <Github className="w-4 h-4 text-burgundy" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-burgundy transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-burgundy" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profileData.socials.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-burgundy transition-colors"
                >
                  <span className="font-serif font-bold text-sm text-burgundy">P</span>
                  <span>Pinterest · {profileData.creativeBrand}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Abstract Editorial Composition */}
            <div className="lg:col-span-5">
              <HeroComposition />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DISCOVER — PINTEREST-INSPIRED PERSONAL COLLECTION */}
      <section id="discover" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="01"
            eyebrow="Curated Discovery Feed"
            heading="A Collection of Things That Define Me."
            subheading="A little engineering, a little research, a little creativity — and everything in between."
          />

          {/* Pinterest-Inspired Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter discovery collection by category"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8"
          >
            {discoverCategories.map((category) => {
              const isSelected = selectedDiscoverCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedDiscoverCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isSelected
                      ? 'bg-burgundy text-softwhite shadow-sm'
                      : 'bg-softwhite border border-champagne text-charcoal/80 hover:border-burgundy/50 hover:text-burgundy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry Grid */}
          <div className="masonry-grid">
            {filteredDiscoverItems.map((item) => (
              <div key={item.id} className="masonry-item">
                <DiscoverCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME — FOUR DIMENSIONS OF IDENTITY */}
      <section id="about" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="02"
            eyebrow="About Me"
            heading={profileData.about.heading}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Editorial Narrative */}
            <div className="lg:col-span-6 space-y-4 text-base text-charcoal/80 leading-relaxed">
              {profileData.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              {/* Concise Highlights */}
              <div className="pt-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy mb-3">
                  Key Highlights
                </p>
                <div className="flex flex-wrap gap-2">
                  {profileData.about.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-3.5 py-1.5 rounded-full bg-softwhite border border-champagne text-xs sm:text-sm font-medium text-charcoal"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Four Complementary Identity Dimension Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {profileData.about.dimensions.map((dim) => {
                const bgStyles = {
                  burgundy: 'bg-burgundy text-softwhite border-burgundy',
                  champagne: 'bg-champagne-light text-charcoal border-champagne-dark',
                  rose: 'bg-rose-soft/45 text-charcoal border-rose-muted/60',
                  ivory: 'bg-softwhite text-charcoal border-champagne',
                };

                const isDark = dim.accent === 'burgundy';

                return (
                  <article
                    key={dim.id}
                    className={`rounded-3xl border p-6 sm:p-7 shadow-editorial flex flex-col justify-between min-h-[210px] ${
                      bgStyles[dim.accent] || bgStyles.ivory
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-mono text-xs tracking-widest ${
                          isDark ? 'text-champagne' : 'text-burgundy'
                        }`}
                      >
                        {dim.number}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isDark ? 'bg-rose-muted' : 'bg-burgundy'
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold mb-2">
                        {dim.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? 'text-softwhite/90' : 'text-charcoal/80'
                        }`}
                      >
                        {dim.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK — EXACTLY THREE PROJECT ENTRIES */}
      <section id="work" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="03"
            eyebrow="Selected Work"
            heading="Ideas Brought to Life."
            subheading="A selection of digital experiences shaped by curiosity, thoughtful design, and practical problem-solving."
          />

          <div className="space-y-10">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESEARCH AND PUBLICATIONS */}
      <section id="research" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="04"
            eyebrow="Academic Publications & Preprints"
            heading="Ideas, Inquiry & Research."
            subheading="Exploring human-centred artificial intelligence, interpretable decision support, and digital mental health assessment."
          />

          {/* Research Interests & Topic Filter Bar */}
          <div className="mb-8 rounded-2xl bg-softwhite border border-champagne p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy">
                Research Interests &amp; Filter by Topic
              </span>
              {selectedResearchTopic !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedResearchTopic('All')}
                  className="font-mono text-xs text-burgundy underline"
                >
                  Reset Filter
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedResearchTopic('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedResearchTopic === 'All'
                    ? 'bg-burgundy text-softwhite'
                    : 'bg-ivory border border-champagne text-charcoal/80 hover:border-burgundy'
                }`}
              >
                All Publications ({publicationsData.length})
              </button>

              {researchInterests.map((interest) => {
                const hasMatch = publicationsData.some((p) => p.topics.includes(interest));
                const isSelected = selectedResearchTopic === interest;
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() =>
                      hasMatch ? setSelectedResearchTopic(interest) : setSelectedResearchTopic('All')
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-burgundy text-softwhite'
                        : 'bg-ivory border border-champagne text-charcoal/80 hover:border-burgundy/50'
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            {filteredPublications.map((pub) => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROFESSIONAL EXPERIENCE */}
      <section id="experience" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeader
                  number="05"
                  eyebrow="Professional Experience"
                  heading="The Journey So Far."
                  subheading="Corporate training, internships, and structured apprenticeships across web development, data analysis, and artificial intelligence."
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              {experienceData.map((item, idx) => (
                <ExperienceCard
                  key={item.id}
                  item={item}
                  defaultExpanded={idx === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNICAL AND PROFESSIONAL SKILLS — BENTO GRID */}
      <section id="skills" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="06"
            eyebrow="Skills and Tools"
            heading="My Toolkit."
            subheading="A structured overview of the technologies, design disciplines, productivity suites, and collaborative practices I work with."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroupsData.map((group) => (
              <SkillGroup key={group.id} group={group} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. EDUCATION */}
      <section id="education" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="07"
            eyebrow="Academic Background"
            heading="Building the Foundation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationData.map((edu, index) => (
              <article
                key={edu.id}
                className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-burgundy bg-burgundy/10 px-3 py-1 rounded-full">
                      {edu.period}
                    </span>
                    <GraduationCap className="w-5 h-5 text-burgundy/80" />
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-charcoal leading-snug">
                    {edu.degree}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-charcoal/85">
                    {edu.institution}
                  </p>

                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">
                    {edu.highlights}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-champagne flex items-center justify-between">
                  <div className="font-mono text-xs">
                    <span className="text-taupe uppercase mr-1.5">{edu.scoreLabel}:</span>
                    <span className="text-burgundy font-semibold text-sm">
                      {edu.scoreValue}
                    </span>
                  </div>

                  {edu.institutionUrl && index === 0 && (
                    <a
                      href={edu.institutionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-burgundy hover:underline"
                    >
                      <span>Institution</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ACHIEVEMENTS AND RECOGNITION */}
      <section id="achievements" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="08"
            eyebrow="Achievements & Recognition"
            heading="Milestones Along the Way."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievementsData.map((ach) => (
              <article
                key={ach.id}
                className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-burgundy">
                      {ach.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs bg-ivory border border-champagne px-3 py-1 rounded-full text-charcoal">
                      <Award className="w-3.5 h-3.5 text-burgundy" />
                      {ach.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                    {ach.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">
                    {ach.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-champagne flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {ach.highlights.map((h) => (
                      <span
                        key={h}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-ivory border border-champagne text-charcoal/80"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {ach.externalUrl && (
                    <a
                      href={ach.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-burgundy hover:underline"
                    >
                      <span>{ach.externalLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LEADERSHIP, EVENTS AND COMMUNITY INVOLVEMENT */}
      <section id="leadership" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="09"
            eyebrow="Leadership & Community"
            heading="Beyond the Classroom."
            subheading="Organising technical competitions, coordinating student chapters, and managing structured academic initiatives."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadershipData.map((lead) => {
              const isOpen = !!expandedLeadership[lead.id];
              return (
                <article
                  key={lead.id}
                  className="rounded-3xl bg-softwhite border border-champagne p-7 shadow-editorial flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-burgundy font-medium">
                        {lead.role}
                      </span>
                      <span className="font-mono text-xs text-taupe">{lead.period}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                      {lead.title}
                    </h3>

                    <p className="text-xs font-mono text-taupe mt-1">{lead.organiser}</p>

                    <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">
                      {lead.summary}
                    </p>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-champagne/80 space-y-3 text-sm text-charcoal/80">
                        <p className="leading-relaxed">{lead.details}</p>

                        {lead.rounds && (
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-burgundy mb-1.5">
                              Competition Structure
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {lead.rounds.map((r, i) => (
                                <span
                                  key={r}
                                  className="px-2.5 py-1 rounded-full bg-burgundy/10 text-burgundy text-xs font-medium"
                                >
                                  {i + 1}. {r}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {lead.skills.map((skill) => (
                            <span
                              key={skill}
                              className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-ivory border border-champagne text-taupe-dark"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-champagne flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleLeadershipCard(lead.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-burgundy hover:text-burgundy-dark"
                    >
                      <span>{isOpen ? 'Collapse Details' : 'Explore Role & Contributions'}</span>
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                      {lead.officialUrl && (
                        <a
                          href={lead.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-burgundy hover:underline"
                        >
                          <span>{lead.officialUrlLabel}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. BEYOND WORK — CREATIVE CURATION & PERSONAL INTERESTS */}
      <section id="beyond-work" className="py-16 sm:py-24 border-b border-champagne/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="10"
            eyebrow="Beyond Work"
            heading={beyondWorkData.heading}
            subheading={beyondWorkData.subheading}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beyondWorkData.pillars.map((pillar, idx) => (
              <article
                key={pillar.id}
                className={`rounded-3xl border p-6 shadow-editorial flex flex-col justify-between ${
                  idx === 0
                    ? 'bg-rose-soft/35 border-rose-muted'
                    : 'bg-softwhite border-champagne'
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-burgundy">
                    {pillar.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal mt-1.5">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-champagne/80">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-ivory border border-champagne text-taupe-dark"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {pillar.linkUrl && (
                    <a
                      href={pillar.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:underline"
                    >
                      <span>{pillar.linkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CONTACT SECTION */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-softwhite border border-champagne shadow-editorial p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-burgundy">
                  11 · Let&apos;s Connect
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-3 leading-tight">
                  Start a Thoughtful Conversation.
                </h2>
                <p className="mt-4 text-base text-charcoal/75 leading-relaxed">
                  Whether you would like to discuss software engineering, human-centred AI
                  research, visual design, or creative collaborations, feel free to reach out.
                </p>

                <div className="mt-8 space-y-3 text-sm">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-ivory border border-champagne hover:border-burgundy transition-colors"
                  >
                    <Mail className="w-4 h-4 text-burgundy shrink-0" />
                    <span className="font-medium text-charcoal">{profileData.email}</span>
                  </a>

                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-ivory border border-champagne hover:border-burgundy transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-burgundy shrink-0" />
                    <span className="font-medium text-charcoal">LinkedIn · Aayushi Asole</span>
                  </a>

                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-ivory border border-champagne hover:border-burgundy transition-colors"
                  >
                    <Github className="w-4 h-4 text-burgundy shrink-0" />
                    <span className="font-medium text-charcoal">GitHub · @aayushiasole</span>
                  </a>

                  <a
                    href={profileData.socials.pinterest}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-ivory border border-champagne hover:border-burgundy transition-colors"
                  >
                    <span className="w-4 h-4 inline-flex items-center justify-center font-serif font-bold text-burgundy shrink-0">
                      P
                    </span>
                    <span className="font-medium text-charcoal">
                      Pinterest · {profileData.creativeBrand}
                    </span>
                  </a>
                </div>
              </div>

              <p className="mt-8 font-mono text-xs text-taupe">
                Based in {profileData.location}
              </p>
            </div>

            {/* Clean Editorial Message Composer */}
            <div className="lg:col-span-7 bg-ivory rounded-3xl border border-champagne p-6 sm:p-8">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-charcoal/80 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      placeholder="Enter your name"
                      className="w-full rounded-xl bg-softwhite border border-champagne px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/70 focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-charcoal/80 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-softwhite border border-champagne px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/70 focus:border-burgundy focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-charcoal/80 mb-1.5"
                  >
                    Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, subject: e.target.value })
                    }
                    placeholder="Research, design collaboration, or general note"
                    className="w-full rounded-xl bg-softwhite border border-champagne px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/70 focus:border-burgundy focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-charcoal/80 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    placeholder="Write your message here..."
                    className="w-full rounded-xl bg-softwhite border border-champagne px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/70 focus:border-burgundy focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy text-softwhite text-sm font-medium hover:bg-burgundy-dark transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Compose Email</span>
                  </button>

                  {contactSubmitted && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy">
                      <CheckCircle2 className="w-4 h-4" />
                      Opening your email client...
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
