import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Github, Linkedin, ChevronDown } from 'lucide-react';
import Monogram from './Monogram';
import { profileData } from '../data/profile';

const primaryNavItems = [
  { label: 'Home', hash: '#home' },
  { label: 'Discover', hash: '#discover' },
  { label: 'About', hash: '#about' },
  { label: 'Work', hash: '#work' },
  { label: 'Research', hash: '#research' },
  { label: 'Experience', hash: '#experience' },
];

const secondaryNavItems = [
  { label: 'Achievements', hash: '#achievements' },
  { label: 'Beyond Work', hash: '#beyond-work' },
  { label: 'Contact', hash: '#contact' },
];

const allNavItems = [...primaryNavItems, ...secondaryNavItems];

function PinterestIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 20l4-9" />
      <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      if (!isHomePage) return;
      const sectionIds = allNavItems.map((item) => item.hash.replace('#', ''));
      let current = '#home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveHash(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    setMoreOpen(false);

    if (isHomePage) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setActiveHash(hash);
      }
    } else {
      navigate(`/${hash}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-champagne shadow-sm'
          : 'bg-ivory/85 backdrop-blur-sm border-b border-champagne/60'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        {/* Left Brand Identity */}
        <Link
          to="/"
          onClick={(e) => {
            if (isHomePage) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveHash('#home');
            }
          }}
          className="flex items-center gap-3 group focus-visible:outline-burgundy"
          aria-label="Aayushi Asole Home"
        >
          <Monogram size="sm" className="transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-tight text-charcoal leading-none">
              Aayushi Asole
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-taupe mt-1">
              Digital Journal
            </span>
          </div>
        </Link>

        {/* Desktop Pill Navigation */}
        <div className="hidden lg:flex items-center bg-softwhite/90 border border-champagne rounded-full px-2 py-1.5 shadow-sm">
          {primaryNavItems.map((item) => {
            const isActive =
              (isHomePage && activeHash === item.hash) ||
              (!isHomePage && item.hash === '#work' && location.pathname.startsWith('/work'));

            return (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                onClick={(e) => handleNavClick(e, item.hash)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-burgundy text-softwhite shadow-sm'
                    : 'text-charcoal/80 hover:text-burgundy hover:bg-champagne/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Grouped Secondary Navigation Dropdown for Clean Hierarchy */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                secondaryNavItems.some((s) => isHomePage && activeHash === s.hash)
                  ? 'bg-burgundy text-softwhite'
                  : 'text-charcoal/80 hover:text-burgundy hover:bg-champagne/40'
              }`}
            >
              <span>More</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-softwhite border border-champagne shadow-editorial p-1.5 z-50">
                {secondaryNavItems.map((item) => {
                  const isActive = isHomePage && activeHash === item.hash;
                  return (
                    <a
                      key={item.hash}
                      href={`/${item.hash}`}
                      onClick={(e) => handleNavClick(e, item.hash)}
                      className={`block px-3.5 py-2 rounded-xl text-sm transition-colors ${
                        isActive
                          ? 'bg-burgundy/10 text-burgundy font-medium'
                          : 'text-charcoal/85 hover:bg-ivory hover:text-burgundy'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Social Icons + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 bg-softwhite border border-champagne rounded-full px-2.5 py-1.5">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-1.5 rounded-full text-charcoal/75 hover:text-burgundy hover:bg-ivory transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-1.5 rounded-full text-charcoal/75 hover:text-burgundy hover:bg-ivory transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={profileData.socials.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest — That Girl Edit Co."
              className="p-1.5 rounded-full text-charcoal/75 hover:text-burgundy hover:bg-ivory transition-colors"
            >
              <PinterestIcon className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2.5 rounded-full bg-softwhite border border-champagne text-charcoal hover:text-burgundy transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-softwhite border-b border-champagne px-4 pt-3 pb-6 shadow-editorial"
        >
          <div className="grid grid-cols-2 gap-2">
            {allNavItems.map((item) => {
              const isActive = isHomePage && activeHash === item.hash;
              return (
                <a
                  key={item.hash}
                  href={`/${item.hash}`}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-burgundy text-softwhite'
                      : 'bg-ivory/70 text-charcoal hover:bg-champagne/50 hover:text-burgundy'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-champagne flex items-center justify-between">
            <span className="font-mono text-xs text-taupe uppercase tracking-wider">
              Connect
            </span>
            <div className="flex items-center gap-3">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal hover:text-burgundy"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal hover:text-burgundy"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href={profileData.socials.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal hover:text-burgundy"
              >
                <PinterestIcon className="w-4 h-4" /> Pinterest
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
