'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EditorialHeader from '../navigation/EditorialHeader';
import InstitutionalFooter from '../footer/InstitutionalFooter';
import { useLenisScroll } from '../providers/SmoothScrollProvider';

export interface LegalSectionItem {
  id: string;
  number: string;
  title: string;
}

interface LegalDocumentLayoutProps {
  docCode: string;
  categoryLabel: string;
  titleMain: string;
  titleAccent: string;
  subtitle: string;
  effectiveDate: string;
  lastReviewed: string;
  jurisdiction: string;
  executiveSummary: string;
  sections: LegalSectionItem[];
  children: React.ReactNode;
}

const GOVERNANCE_TABS = [
  { label: 'Terms of Service', href: '/terms', code: 'MSA-01' },
  { label: 'Global Privacy Policy', href: '/privacy', code: 'DPA-02' },
  { label: 'Accessibility & ADA', href: '/accessibility', code: 'ADA-03' },
  { label: 'Corporate Profile', href: '/about', code: 'CORP-04' },
];

export default function LegalDocumentLayout({
  docCode,
  categoryLabel,
  titleMain,
  titleAccent,
  subtitle,
  effectiveDate,
  lastReviewed,
  jurisdiction,
  executiveSummary,
  sections,
  children,
}: LegalDocumentLayoutProps) {
  const pathname = usePathname();
  const { scrollTo } = useLenisScroll();
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || '');

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -60% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleJump = (id: string) => {
    setActiveId(id);
    scrollTo(`#${id}`, { offset: -110, duration: 1.0 });
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink relative">
      <EditorialHeader />

      <main className="pt-28 sm:pt-36 pb-24">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-12">
          {/* Breadcrumb & Document Classification Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D1CBD0] mb-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-stone">
              <Link href="/" className="hover:text-cobalt transition-colors">
                HOME
              </Link>
              <span>//</span>
              <span className="text-stone-dark">CORPORATE GOVERNANCE</span>
              <span>//</span>
              <span className="text-ink font-bold">{docCode}</span>
            </nav>

            <div className="flex items-center gap-3 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 bg-canvas border border-ink font-mono text-[11px] uppercase tracking-widest font-semibold text-ink hover:bg-ink hover:text-canvas transition-colors shadow-tactile-sm"
              >
                PRINT / EXPORT RECORD ⎙
              </button>
            </div>
          </div>

          {/* Governance Navigation Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-ink mb-12 divide-y lg:divide-y-0 lg:divide-x divide-ink/20 bg-canvas-muted shadow-tactile-sm print:hidden">
            {GOVERNANCE_TABS.map((tab) => {
              const isActive = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`p-4 flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-ink text-canvas'
                      : 'hover:bg-canvas text-ink'
                  }`}
                >
                  <div>
                    <div
                      className={`font-mono text-[9px] tracking-[0.15em] uppercase ${
                        isActive ? 'text-cobalt-light font-bold' : 'text-stone'
                      }`}
                    >
                      {tab.code}
                    </div>
                    <div className="font-display text-base sm:text-lg font-bold uppercase tracking-tight mt-0.5">
                      {tab.label}
                    </div>
                  </div>
                  <span className="font-mono text-xs">{isActive ? '●' : '→'}</span>
                </Link>
              );
            })}
          </div>

          {/* Hero Legal Header */}
          <header className="pb-12 border-b-2 border-ink mb-14">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-cobalt text-canvas font-mono text-[11px] tracking-[0.16em] uppercase font-bold">
                {categoryLabel}
              </span>
              <span className="w-8 h-px bg-[#D1CBD0]" />
              <span className="font-mono text-xs text-stone tracking-[0.14em] uppercase">
                TRIPLE MOTIVE &middot; DENVER, COLORADO, UNITED STATES
              </span>
            </div>

            <h1 className="font-display uppercase font-bold text-ink text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.92] tracking-[-0.02em] mb-6">
              {titleMain} <span className="text-cobalt">{titleAccent}</span>
            </h1>

            <p className="max-w-[68ch] text-base sm:text-lg text-ink-soft leading-relaxed mb-10">
              {subtitle}
            </p>

            {/* Statutory Metadata Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-canvas-muted border border-ink/30 p-5 font-mono text-xs">
              <div>
                <div className="text-[10px] text-stone uppercase tracking-wider">DOCUMENT REFERENCE</div>
                <div className="text-ink font-bold mt-1">{docCode}</div>
              </div>
              <div>
                <div className="text-[10px] text-stone uppercase tracking-wider">EFFECTIVE DATE</div>
                <div className="text-ink font-bold mt-1">{effectiveDate}</div>
              </div>
              <div>
                <div className="text-[10px] text-stone uppercase tracking-wider">LAST STATUTORY REVIEW</div>
                <div className="text-ink font-bold mt-1">{lastReviewed}</div>
              </div>
              <div>
                <div className="text-[10px] text-stone uppercase tracking-wider">GOVERNING JURISDICTION</div>
                <div className="text-cobalt font-bold mt-1">{jurisdiction}</div>
              </div>
            </div>
          </header>

          {/* 12-Column Manuscript Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Sticky Interactive Clause Index */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6 print:hidden">
              <div className="bg-canvas border-2 border-ink p-6 shadow-tactile">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#D1CBD0]">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    CLAUSE INDEX
                  </span>
                  <span className="font-mono text-[10px] text-stone">
                    {sections.length} ARTICLES
                  </span>
                </div>

                <nav aria-label="Document Clauses" className="flex flex-col gap-1 max-h-[58vh] overflow-y-auto pr-1">
                  {sections.map((sec) => {
                    const active = activeId === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => handleJump(sec.id)}
                        className={`text-left px-3 py-2.5 text-xs font-mono transition-all flex items-start gap-3 border-l-2 ${
                          active
                            ? 'border-cobalt bg-cobalt/10 text-ink font-bold'
                            : 'border-transparent text-stone-dark hover:text-ink hover:bg-canvas-muted'
                        }`}
                      >
                        <span className={active ? 'text-cobalt font-bold' : 'text-stone'}>
                          {sec.number}
                        </span>
                        <span className="leading-snug">{sec.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Direct Legal & Compliance Officer Card */}
              <div className="bg-canvas-muted border border-ink/40 p-6 text-xs font-mono space-y-2.5">
                <div className="text-[10px] text-cobalt font-bold uppercase tracking-[0.15em]">
                  LEGAL &amp; COMPLIANCE OFFICE
                </div>
                <div className="text-ink font-bold">Triple Motive</div>
                <div className="text-stone-dark">Denver, Colorado, United States</div>
                <div className="pt-2 border-t border-[#D1CBD0] space-y-1">
                  <div>
                    Email:{' '}
                    <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-semibold hover:underline">
                      lisa@triplemotive.net
                    </a>
                  </div>
                  <div>
                    Phone:{' '}
                    <a href="tel:+13032422757" className="text-ink font-semibold hover:text-cobalt">
                      +1 (303) 242-2757
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Column: Primary Legal Manuscript */}
            <article className="lg:col-span-8 space-y-12">
              {/* Executive Legal Summary Box */}
              <div className="bg-canvas-muted border-2 border-ink p-7 sm:p-9 shadow-tactile">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cobalt mb-2">
                  EXECUTIVE SUMMARY // PLAIN-LANGUAGE OVERVIEW
                </div>
                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {executiveSummary}
                </p>
              </div>

              {/* Clauses Content */}
              <div className="space-y-12">{children}</div>

              {/* Formal Statutory Attestation & Notice Block */}
              <div className="mt-16 pt-10 border-t-2 border-ink bg-canvas-muted border border-ink p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#D1CBD0]">
                  <div>
                    <div className="font-mono text-[10px] text-cobalt font-bold uppercase tracking-[0.16em]">
                      OFFICIAL NOTICES &amp; STATUTORY COMMUNICATIONS
                    </div>
                    <div className="font-display text-2xl font-bold uppercase text-ink mt-1">
                      TRIPLE MOTIVE // DENVER HEADQUARTERS
                    </div>
                  </div>
                  <div className="px-3 py-1.5 border border-ink bg-canvas font-mono text-[10px] font-bold uppercase">
                    AUTHENTICATED RECORD
                  </div>
                </div>

                <p className="text-sm text-ink-soft leading-relaxed mb-6">
                  All formal legal notices, regulatory inquiries, data subject requests, intellectual property correspondence, or corporate due diligence verifications regarding Triple Motive must be directed in writing to our headquarters contact below:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs bg-canvas border border-[#D1CBD0] p-6">
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-stone uppercase">ENTITY &amp; JURISDICTION</div>
                    <div className="font-bold text-ink">Triple Motive</div>
                    <div className="text-stone-dark">Brand Strategy &amp; Relational Architecture</div>
                    <div className="text-stone-dark">Denver, Colorado, United States</div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-stone uppercase">DESIGNATED COMPLIANCE CONTACT</div>
                    <div>
                      Attn: Managing Partner &amp; Legal Desk
                    </div>
                    <div>
                      Email:{' '}
                      <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-bold hover:underline">
                        lisa@triplemotive.net
                      </a>
                    </div>
                    <div>
                      Telephone:{' '}
                      <a href="tel:+13032422757" className="text-ink font-bold hover:text-cobalt">
                        +1 (303) 242-2757
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>

      <InstitutionalFooter />
    </div>
  );
}
