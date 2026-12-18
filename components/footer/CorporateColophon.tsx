'use client';

import React from 'react';
import Link from 'next/link';

export default function CorporateColophon() {
  const openCookiePreferences = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
    }
  };

  return (
    <div className="pt-14 border-t-2 border-ink/85 print:border-t print:pt-8">
      {/* 4-Column Institutional Directory */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D1CBD0]">
        {/* Col 1: Brand & U.S. Corporate Domicile (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Triple Motive Emblem"
              className="w-8 h-8 object-contain"
            />
            <span className="font-display text-2xl font-bold uppercase tracking-tight text-ink group-hover:text-cobalt transition-colors">
              TRIPLE MOTIVE
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-stone-dark leading-relaxed max-w-[38ch]">
            Independent U.S. brand strategy, market positioning, and digital experience consultancy headquartered in Denver, Colorado, serving enterprise leadership across North America and Europe.
          </p>
          <div className="pt-1 font-mono text-[10px] text-stone space-y-1 uppercase tracking-wider">
            <div>DOMICILE // STATE OF COLORADO, UNITED STATES</div>
            <div>CLASSIFICATION // NAICS 541613 &middot; 541430 &middot; 541511</div>
          </div>
        </div>

        {/* Col 2: Practice & Methodology (3 cols) */}
        <div className="lg:col-span-3 space-y-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            PRACTICE &amp; ADVISORY
          </div>
          <ul className="space-y-2 text-xs font-mono text-stone-dark">
            <li>
              <Link href="/#hero" className="hover:text-cobalt transition-colors">
                01 // Core Brand Thesis
              </Link>
            </li>
            <li>
              <Link href="/#the-shift" className="hover:text-cobalt transition-colors">
                02 // The Cognitive Shift Matrix
              </Link>
            </li>
            <li>
              <Link href="/#pillars" className="hover:text-cobalt transition-colors">
                03 // Four Pillars of Trust
              </Link>
            </li>
            <li>
              <Link href="/#impact" className="hover:text-cobalt transition-colors">
                04 // Audited Case Evidence
              </Link>
            </li>
            <li>
              <Link href="/#dialogue" className="hover:text-cobalt transition-colors">
                05 // Executive Consultation Desk
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Corporate Governance & Legal (2 cols) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            GOVERNANCE &amp; LEGAL
          </div>
          <ul className="space-y-2 text-xs font-mono text-stone-dark">
            <li>
              <Link href="/about" className="hover:text-cobalt transition-colors">
                Corporate Profile
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-cobalt transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-cobalt transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/accessibility" className="hover:text-cobalt transition-colors">
                Accessibility (ADA)
              </Link>
            </li>
            <li className="print:hidden">
              <button
                type="button"
                onClick={openCookiePreferences}
                className="hover:text-cobalt transition-colors text-left"
              >
                Cookie Governance
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Official Corporate Contacts (3 cols) */}
        <div className="lg:col-span-3 space-y-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            OFFICIAL CORPORATE DESK
          </div>
          <div className="space-y-2 text-xs font-mono text-stone-dark">
            <div>
              <span className="text-stone">U.S. Headquarters:</span>{' '}
              <span className="text-ink font-medium">Denver, Colorado, USA</span>
            </div>
            <div>
              <span className="text-stone">Liaison Desks:</span>{' '}
              <span>New York, NY &middot; London, UK</span>
            </div>
            <div>
              <span className="text-stone">Telephone:</span>{' '}
              <a href="tel:+13032422757" className="text-ink font-semibold hover:text-cobalt">
                +1 (303) 242-2757
              </a>
            </div>
            <div>
              <span className="text-stone">Direct Email:</span>{' '}
              <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-semibold hover:underline">
                lisa@triplemotive.net
              </a>
            </div>
            <div className="text-[10px] text-stone pt-1">
              Operating Hours: Mon–Fri, 08:30–17:30 Mountain Time (MT)
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Statutory & Regulatory Bar */}
      <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[11px] font-mono text-stone">
        <div>
          © {new Date().getFullYear()} TRIPLE MOTIVE. ALL RIGHTS RESERVED. GOVERNED BY THE LAWS OF THE STATE OF COLORADO, UNITED STATES.
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="px-2 py-0.5 bg-canvas-muted border border-[#D1CBD0] text-[10px] text-ink font-semibold">
            CPA &amp; CCPA COMPLIANT
          </span>
          <span className="px-2 py-0.5 bg-canvas-muted border border-[#D1CBD0] text-[10px] text-ink font-semibold">
            GDPR / UK GDPR ALIGNED
          </span>
          <span className="px-2 py-0.5 bg-canvas-muted border border-[#D1CBD0] text-[10px] text-ink font-semibold">
            WCAG 2.1 AA
          </span>
        </div>
      </div>
    </div>
  );
}
