import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import Monogram from './Monogram';
import { profileData } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-softwhite border-t border-champagne mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-champagne">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Monogram size="md" />
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">
                  {profileData.name}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-taupe">
                  Computer Engineering · Design · Research
                </p>
              </div>
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed max-w-md">
              A curated digital journal documenting work across software engineering,
              human-centred mental health research, visual composition, and student leadership.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy mb-4">
              Sections
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link to="/#discover" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Discover
              </Link>
              <Link to="/#about" className="text-charcoal/80 hover:text-burgundy transition-colors">
                About
              </Link>
              <Link to="/#work" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Selected Work
              </Link>
              <Link to="/#research" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Research
              </Link>
              <Link to="/#experience" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Experience
              </Link>
              <Link to="/#skills" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Skills &amp; Tools
              </Link>
              <Link to="/#achievements" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Achievements
              </Link>
              <Link to="/#beyond-work" className="text-charcoal/80 hover:text-burgundy transition-colors">
                Beyond Work
              </Link>
            </div>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-burgundy mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2 text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  <Mail className="w-4 h-4 text-burgundy" />
                  <span>{profileData.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  <Github className="w-4 h-4 text-burgundy" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-burgundy" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.socials.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  <span className="w-4 h-4 inline-flex items-center justify-center font-serif font-bold text-burgundy">
                    P
                  </span>
                  <span>Pinterest — {profileData.creativeBrand}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-taupe">
          <p>
            © {new Date().getFullYear()} {profileData.name}. {profileData.location}.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-charcoal/75 hover:text-burgundy transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
