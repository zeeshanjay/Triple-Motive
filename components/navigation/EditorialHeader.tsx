'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenisScroll } from '../providers/SmoothScrollProvider';

export default function EditorialHeader() {
  const { scrollTo } = useLenisScroll();
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const [isOpen, setIsOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [times, setTimes] = useState({ denver: '', nyc: '', ldn: '' });

  // Update atelier clocks (Denver, NYC, London)
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimes({
        denver: now.toLocaleTimeString('en-US', {
          timeZone: 'America/Denver',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
        nyc: now.toLocaleTimeString('en-US', {
          timeZone: 'America/New_York',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
        ldn: now.toLocaleTimeString('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close menu on Escape key & lock body scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { num: '01', title: 'CORE PHILOSOPHY', target: '#hero', sub: 'THESIS & RELATIONAL ARCHITECTURE', type: 'section' },
    { num: '02', title: 'THE COGNITIVE SHIFT', target: '#the-shift', sub: 'MARKETING VS BRANDING MATRIX', type: 'section' },
    { num: '03', title: 'FOUR PILLARS OF TRUST', target: '#pillars', sub: 'SYSTEMIC METHODOLOGY', type: 'section' },
    { num: '04', title: 'EMPIRICAL IMPACT', target: '#impact', sub: 'AUDITED CASE EVIDENCE', type: 'section' },
    { num: '05', title: 'CORPORATE PROFILE', target: '/about', sub: 'GOVERNANCE, CREDENTIALS & U.S. HQ', type: 'route' },
    { num: '06', title: 'INITIATE DIALOGUE', target: '#dialogue', sub: 'DIRECT STRATEGIST INTAKE', type: 'section' },
  ];

  const navigateToSection = (hash: string) => {
    setIsOpen(false);
    if (isHome) {
      setTimeout(() => {
        scrollTo(hash, { offset: -20, duration: 1.4 });
        if (hash === '#dialogue') {
          window.dispatchEvent(new CustomEvent('focus-dialogue'));
        }
      }, 220);
    } else {
      router.push(`/${hash}`);
    }
  };

  const handleNavClick = (link: { target: string; type: string }) => {
    if (link.type === 'route') {
      setIsOpen(false);
      router.push(link.target);
      return;
    }
    navigateToSection(link.target);
  };

  const handleLogoClick = () => {
    setIsOpen(false);
    if (isHome) {
      scrollTo('#hero');
    } else {
      router.push('/');
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <>
      {/* Fixed Clean Editorial Top Bar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-canvas/95 backdrop-blur-md border-b border-[#D1CBD0]/80 transition-all print:static print:border-b-2 print:border-ink">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-12 py-4 flex items-center justify-between gap-6">
          {/* Left: Brand Logotype + Corporate Origin Tag */}
          <div className="flex items-center gap-6">
            <button
              onClick={handleLogoClick}
              className="text-left group flex items-center gap-3.5 focus:outline-none"
            >
              <img
                src="/logo.png"
                alt="Triple Motive Monogram Logo"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-105 transition-transform duration-200"
              />
              <div className="flex flex-col">
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink uppercase leading-none group-hover:text-cobalt transition-colors duration-200">
                  TRIPLE MOTIVE
                </span>
                <span className="hidden xl:inline-block font-mono text-[9px] text-stone tracking-[0.16em] uppercase mt-0.5">
                  DENVER, CO &middot; UNITED STATES
                </span>
              </div>
            </button>

            {/* Subtle Desktop Quick Navigation Bar */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 pl-6 border-l border-[#D1CBD0]/80 font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              <Link
                href="/about"
                className={`transition-colors hover:text-cobalt ${
                  pathname === '/about' ? 'text-cobalt font-bold' : 'text-stone-dark'
                }`}
              >
                Corporate Profile
              </Link>
              <button
                onClick={() => navigateToSection('#pillars')}
                className="text-stone-dark hover:text-cobalt transition-colors uppercase tracking-[0.14em]"
              >
                Methodology
              </button>
              <button
                onClick={() => navigateToSection('#impact')}
                className="text-stone-dark hover:text-cobalt transition-colors uppercase tracking-[0.14em]"
              >
                Case Audits
              </button>
              <Link
                href="/terms"
                className={`transition-colors hover:text-cobalt ${
                  pathname === '/terms' || pathname === '/privacy'
                    ? 'text-cobalt font-bold'
                    : 'text-stone-dark'
                }`}
              >
                Governance
              </Link>
            </nav>
          </div>

          {/* Right Action Elements: Start Dialogue + 3-Lines Trigger */}
          <div className="flex items-center gap-3 sm:gap-4 print:hidden">
            <button
              onClick={() => navigateToSection('#dialogue')}
              className="hidden sm:inline-flex px-5 py-2.5 bg-ink text-canvas font-mono text-xs uppercase tracking-widest font-semibold hover:bg-cobalt hover:border-cobalt transition-all duration-200 border border-ink shadow-tactile-sm items-center gap-2"
            >
              <span>START DIALOGUE</span>
              <span className="text-cobalt-light">→</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Full Navigation Menu"
              aria-expanded={isOpen}
              className="p-3 bg-canvas border border-ink shadow-tactile-sm hover:bg-ink hover:text-canvas transition-colors duration-200 flex flex-col justify-center items-center gap-1.5 w-11 h-11 group"
            >
              <span
                className={`w-5 h-0.5 bg-current transition-all duration-300 ${
                  isOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-current transition-all duration-200 ${
                  isOpen ? 'opacity-0 scale-0' : ''
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-current transition-all duration-300 ${
                  isOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Page Institutional Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-canvas text-ink flex flex-col justify-between overflow-y-auto pt-24 pb-12 px-6 sm:px-12 select-none"
          >
            {/* Top Bar inside Menu */}
            <div className="max-w-[1720px] w-full mx-auto flex items-center justify-between pb-6 border-b border-[#D1CBD0]">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-cobalt animate-ping" />
                <span className="font-mono text-xs font-bold text-ink tracking-widest uppercase">
                  DIRECTORY // CORPORATE &amp; PRACTICE INDEX
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="font-mono text-xs text-stone hover:text-ink tracking-widest uppercase flex items-center gap-2 group"
              >
                <span>[ESC]</span>
                <span className="group-hover:translate-x-0.5 transition-transform">CLOSE ✕</span>
              </button>
            </div>

            {/* Main Full-Page Menu Grid */}
            <div className="max-w-[1720px] w-full mx-auto my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Editorial Navigation */}
              <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-5">
                {navLinks.map((link, idx) => (
                  <motion.button
                    key={link.num}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.35 }}
                    onClick={() => handleNavClick(link)}
                    className="text-left group flex flex-col sm:flex-row sm:items-baseline justify-between py-3 border-b border-[#D1CBD0]/60 hover:border-ink transition-colors"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs sm:text-sm font-bold text-cobalt tracking-widest">
                        {link.num}
                      </span>
                      <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-ink group-hover:text-cobalt transition-colors duration-200">
                        {link.title}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] sm:text-xs text-stone group-hover:text-ink tracking-wider uppercase mt-1 sm:mt-0">
                      {link.sub} →
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Right Column: Corporate Identity, Monograph Dispatch & Global Ateliers */}
              <div className="lg:col-span-5 flex flex-col gap-7 bg-canvas-muted border-2 border-ink p-8 sm:p-10 shadow-tactile-lg">
                <div>
                  <div className="font-mono text-[10px] text-cobalt tracking-[0.16em] uppercase font-bold mb-2">
                    CORPORATE OVERVIEW // UNITED STATES HQ
                  </div>
                  <p className="text-sm sm:text-base text-ink leading-relaxed">
                    Triple Motive is a U.S.-headquartered brand strategy, market positioning, and digital architecture consultancy based in Denver, Colorado. We partner with enterprise leadership teams and category-defining founders across North America and Europe.
                  </p>
                </div>

                {/* Private Monograph / Dispatch Subscription */}
                <div className="pt-5 border-t border-[#D1CBD0]">
                  <div className="font-mono text-[10px] text-stone tracking-[0.14em] uppercase font-bold mb-2">
                    EXECUTIVE RESEARCH BRIEFINGS
                  </div>
                  <p className="text-xs text-stone mb-4">
                    Quarterly monographs on brand equity governance, relational market positioning, and pricing inelasticity.
                  </p>

                  {subscribed ? (
                    <div className="p-4 bg-cobalt text-canvas font-mono text-xs border border-ink">
                      ✓ REGISTERED FOR QUARTERLY EXECUTIVE MONOGRAPHS.
                    </div>
                  ) : (
                    <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="executive@organization.com"
                        className="flex-1 px-4 py-3 bg-canvas border border-ink text-ink font-mono text-xs focus:outline-none focus:ring-2 focus:ring-cobalt"
                      />
                      <button
                        type="submit"
                        className="px-5 py-3 bg-ink text-canvas font-mono text-xs uppercase tracking-widest font-semibold hover:bg-cobalt transition-colors whitespace-nowrap"
                      >
                        SUBSCRIBE →
                      </button>
                    </form>
                  )}
                </div>

                {/* Active Global Ateliers with Denver, Colorado */}
                <div className="pt-5 border-t border-[#D1CBD0]">
                  <div className="font-mono text-[10px] text-stone tracking-[0.14em] uppercase font-bold mb-3">
                    OPERATIONAL TELEMETRY
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    <div>
                      <div className="text-stone text-[10px]">DENVER // U.S. HQ</div>
                      <div className="font-bold text-ink">{times.denver || '10:23'}</div>
                    </div>
                    <div>
                      <div className="text-stone text-[10px]">NYC // EAST COAST</div>
                      <div className="font-bold text-ink">{times.nyc || '12:23'}</div>
                    </div>
                    <div>
                      <div className="text-stone text-[10px]">LDN // EMEA DESK</div>
                      <div className="font-bold text-ink">{times.ldn || '17:23'}</div>
                    </div>
                  </div>
                </div>

                {/* Direct Communications */}
                <div className="pt-4 border-t border-[#D1CBD0] text-xs font-mono text-stone space-y-1">
                  <div>
                    Executive Desk:{' '}
                    <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-medium hover:underline">
                      lisa@triplemotive.net
                    </a>
                  </div>
                  <div>
                    Telephone:{' '}
                    <a href="tel:+13032422757" className="text-ink font-medium hover:text-cobalt">
                      +1 (303) 242-2757
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legal & Governance Footer inside Menu */}
            <div className="max-w-[1720px] w-full mx-auto pt-6 border-t border-[#D1CBD0] flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-stone">
              <div>
                © {new Date().getFullYear()} TRIPLE MOTIVE. HEADQUARTERED IN DENVER, COLORADO, USA.
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-cobalt transition-colors uppercase"
                >
                  Corporate Profile
                </Link>
                <span>•</span>
                <Link
                  href="/terms"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-cobalt transition-colors uppercase"
                >
                  Terms of Service
                </Link>
                <span>•</span>
                <Link
                  href="/privacy"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-cobalt transition-colors uppercase"
                >
                  Privacy Policy
                </Link>
                <span>•</span>
                <Link
                  href="/accessibility"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-cobalt transition-colors uppercase"
                >
                  Accessibility
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
