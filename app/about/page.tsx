import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import EditorialHeader from '@/components/navigation/EditorialHeader';
import InstitutionalFooter from '@/components/footer/InstitutionalFooter';

export const metadata: Metadata = {
  title: 'Corporate Profile, Governance & U.S. Operations | TRIPLE MOTIVE',
  description:
    'Official corporate profile, industry classifications (NAICS 541613, 541430, 541511), executive governance standards, and Denver, Colorado headquarters directory for Triple Motive.',
};

const PRACTICE_PILLARS = [
  {
    code: 'PRACTICE // 01',
    naics: 'NAICS 541613',
    title: 'Enterprise Brand Strategy & Market Positioning',
    summary:
      'Comprehensive competitive audits, category creation theses, institutional narrative architecture, M&A brand harmonization, and pricing power frameworks for growth-stage and enterprise organizations.',
  },
  {
    code: 'PRACTICE // 02',
    naics: 'NAICS 541430',
    title: 'Visual & Verbal Identity Systems',
    summary:
      'Design token architectures, bespoke typography hierarchies, industrial monogram systems, executive verbal lexicons, and multi-market brand governance manuals.',
  },
  {
    code: 'PRACTICE // 03',
    naics: 'NAICS 541613',
    title: 'Relational Ecosystem & Thought Leadership',
    summary:
      'Executive communications strategy, organic category authority programs, institutional stakeholder alignment, and long-horizon customer retention flywheels.',
  },
  {
    code: 'PRACTICE // 04',
    naics: 'NAICS 541511',
    title: 'Custom Digital Flagships & Web Architecture',
    summary:
      'Full-stack Next.js web engineering, interactive 3D/WebGL spatial interfaces, semantic search architecture, WCAG 2.1 AA accessibility compliance, and high-conversion UX systems.',
  },
];

const DELIVERY_PHASES = [
  {
    phase: 'PHASE I',
    duration: 'WEEKS 01 – 03',
    title: 'Diagnostic Due Diligence & Market Audit',
    detail:
      'Executive stakeholder interviews, customer perception research, competitive positioning analysis, and strategic friction diagnosis.',
  },
  {
    phase: 'PHASE II',
    duration: 'WEEKS 04 – 07',
    title: 'Relational Brand Thesis & Architecture',
    detail:
      'Formulation of the core positioning codex, audience empathy matrices, messaging hierarchy, and bilateral leadership sign-off.',
  },
  {
    phase: 'PHASE III',
    duration: 'WEEKS 08 – 14',
    title: 'Identity & Digital Flagship Execution',
    detail:
      'Production of visual/verbal design systems, interactive digital properties, performance engineering, and QA verification.',
  },
  {
    phase: 'PHASE IV',
    duration: 'ONGOING ADVISORY',
    title: 'Market Rollout & Executive Stewardship',
    detail:
      'Internal team enablement, launch orchestration, quarterly brand equity audits, and retained partner-level counsel.',
  },
];

export default function CorporateProfilePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink relative">
      <EditorialHeader />

      <main className="pt-28 sm:pt-36 pb-24">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-12">
          {/* Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D1CBD0] mb-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-stone">
              <Link href="/" className="hover:text-cobalt transition-colors">
                HOME
              </Link>
              <span>//</span>
              <span className="text-stone-dark">INSTITUTIONAL DIRECTORY</span>
              <span>//</span>
              <span className="text-ink font-bold">CORPORATE PROFILE</span>
            </nav>

            <span className="font-mono text-[11px] text-cobalt font-bold uppercase tracking-widest">
              UNITED STATES HEADQUARTERS &middot; DENVER, COLORADO
            </span>
          </div>

          {/* Governance Quick Switcher */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-ink mb-14 divide-y lg:divide-y-0 lg:divide-x divide-ink/20 bg-canvas-muted shadow-tactile-sm">
            <Link href="/terms" className="p-4 flex items-center justify-between hover:bg-canvas text-ink transition-colors">
              <div>
                <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-stone">MSA-01</div>
                <div className="font-display text-base sm:text-lg font-bold uppercase tracking-tight mt-0.5">Terms of Service</div>
              </div>
              <span className="font-mono text-xs">→</span>
            </Link>
            <Link href="/privacy" className="p-4 flex items-center justify-between hover:bg-canvas text-ink transition-colors">
              <div>
                <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-stone">DPA-02</div>
                <div className="font-display text-base sm:text-lg font-bold uppercase tracking-tight mt-0.5">Global Privacy Policy</div>
              </div>
              <span className="font-mono text-xs">→</span>
            </Link>
            <Link href="/accessibility" className="p-4 flex items-center justify-between hover:bg-canvas text-ink transition-colors">
              <div>
                <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-stone">ADA-03</div>
                <div className="font-display text-base sm:text-lg font-bold uppercase tracking-tight mt-0.5">Accessibility &amp; ADA</div>
              </div>
              <span className="font-mono text-xs">→</span>
            </Link>
            <Link href="/about" className="p-4 flex items-center justify-between bg-ink text-canvas transition-colors">
              <div>
                <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-cobalt-light font-bold">CORP-04</div>
                <div className="font-display text-base sm:text-lg font-bold uppercase tracking-tight mt-0.5">Corporate Profile</div>
              </div>
              <span className="font-mono text-xs">●</span>
            </Link>
          </div>

          {/* Hero Section */}
          <section className="pb-16 border-b-2 border-ink mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-ink text-canvas font-mono text-[11px] tracking-[0.16em] uppercase font-bold">
                    CORPORATE DOSSIER // U.S. CONSULTANCY
                  </span>
                  <span className="w-8 h-px bg-[#D1CBD0]" />
                  <span className="font-mono text-xs text-stone tracking-[0.14em] uppercase">
                    ESTABLISHED COMMERCIAL PRACTICE
                  </span>
                </div>

                <h1 className="font-display uppercase font-bold text-ink text-[clamp(3rem,6.8vw,6.4rem)] leading-[0.92] tracking-[-0.02em]">
                  INSTITUTIONAL <br />
                  <span className="text-cobalt">BRAND ARCHITECTURE</span> <br />
                  &amp; GOVERNANCE.
                </h1>
              </div>

              <div className="lg:col-span-4">
                <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
                  Triple Motive is an independent American brand strategy, market positioning, and digital architecture consultancy headquartered in Denver, Colorado, advising enterprise leadership teams across the United States, United Kingdom, and Europe.
                </p>
              </div>
            </div>
          </section>

          {/* Corporate Fact Sheet & Institutional Overview */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#D1CBD0] mb-16">
            {/* Left 7 Cols: Narrative Mandate */}
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-cobalt">
                01 // CORPORATE MANDATE &amp; COMMERCIAL STANDING
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
                REPLACING TRANSIENT AD DEPENDENCE WITH DURABLE ENTERPRISE EQUITY.
              </h2>
              <div className="space-y-4 text-base text-ink-soft leading-relaxed">
                <p>
                  Modern enterprises face structural margin compression caused by rising algorithmic customer acquisition costs and undifferentiated feature marketing. Triple Motive was established in Denver, Colorado to solve this commercial bottleneck at the board and C-suite level.
                </p>
                <p>
                  Rather than operating as a high-volume advertising vendor, Triple Motive functions as a specialized strategic consultancy. Every client mandate is led directly by senior partners—integrating behavioral positioning research, proprietary brand narrative systems, industrial-grade visual design, and bespoke Next.js digital engineering into a unified commercial moat.
                </p>
                <p>
                  We serve organizations across regulated and high-consequence industries—including enterprise cybersecurity, autonomous aerospace systems, financial technology, and heritage luxury goods—under bilateral Master Services Agreements and strict mutual confidentiality covenants.
                </p>
              </div>
            </div>

            {/* Right 5 Cols: Official Corporate Registry Fact Sheet */}
            <div className="lg:col-span-5">
              <div className="bg-canvas-muted border-2 border-ink p-7 sm:p-9 shadow-tactile-lg">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D1CBD0]">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    CORPORATE FACT SHEET
                  </span>
                  <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[10px] font-bold">
                    VERIFIED DIRECTORY
                  </span>
                </div>

                <dl className="space-y-4 font-mono text-xs">
                  <div className="pb-3 border-b border-[#D1CBD0]/70">
                    <dt className="text-[10px] text-stone uppercase">TRADE &amp; OPERATING NAME</dt>
                    <dd className="text-ink font-bold text-sm mt-0.5">Triple Motive</dd>
                  </div>
                  <div className="pb-3 border-b border-[#D1CBD0]/70">
                    <dt className="text-[10px] text-stone uppercase">PRINCIPAL PLACE OF BUSINESS (U.S. HQ)</dt>
                    <dd className="text-ink font-semibold mt-0.5">Denver, Colorado, United States</dd>
                  </div>
                  <div className="pb-3 border-b border-[#D1CBD0]/70">
                    <dt className="text-[10px] text-stone uppercase">REGIONAL LIAISON PRESENCE</dt>
                    <dd className="text-ink-soft mt-0.5">New York, NY (USA) &middot; London (United Kingdom)</dd>
                  </div>
                  <div className="pb-3 border-b border-[#D1CBD0]/70">
                    <dt className="text-[10px] text-stone uppercase">U.S. NAICS &amp; SIC CLASSIFICATIONS</dt>
                    <dd className="text-ink-soft mt-0.5 space-y-0.5">
                      <div>541613 — Marketing &amp; Brand Consulting Services</div>
                      <div>541430 — Graphic &amp; Identity Design Services</div>
                      <div>541511 — Custom Web &amp; Digital Engineering</div>
                      <div>SIC 8742 — Management Consulting Services</div>
                    </dd>
                  </div>
                  <div className="pb-3 border-b border-[#D1CBD0]/70">
                    <dt className="text-[10px] text-stone uppercase">PRIMARY CONTRACTING MODEL</dt>
                    <dd className="text-ink-soft mt-0.5">B2B Master Services Agreement (MSA) &amp; Fixed-Scope SOW</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-stone uppercase">OFFICIAL CORPORATE COMMUNICATIONS</dt>
                    <dd className="mt-1 space-y-1">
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
                      <div className="text-[10px] text-stone">
                        Hours: Monday – Friday, 08:30 – 17:30 Mountain Time (MT)
                      </div>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* Practice Areas with NAICS Alignment */}
          <section className="pb-16 border-b border-[#D1CBD0] mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-cobalt mb-2">
                  02 // CORE COMMERCIAL CAPABILITIES
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
                  SPECIALIZED ADVISORY &amp; ENGINEERING PRACTICES.
                </h2>
              </div>
              <span className="font-mono text-xs text-stone uppercase">
                NORTH AMERICAN INDUSTRY CLASSIFICATION ALIGNED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRACTICE_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="bg-canvas border-2 border-ink p-8 shadow-tactile-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#D1CBD0]">
                      <span className="font-mono text-xs font-bold text-cobalt">{item.code}</span>
                      <span className="px-2.5 py-0.5 bg-canvas-muted border border-ink/30 font-mono text-[10px] font-bold text-ink">
                        {item.naics}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase text-ink mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Structured Engagement Lifecycle */}
          <section className="pb-16 border-b border-[#D1CBD0] mb-16">
            <div className="mb-10">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-cobalt mb-2">
                03 // ENGAGEMENT GOVERNANCE &amp; DELIVERY PROTOCOL
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
                AUDITABLE FOUR-STAGE CLIENT LIFECYCLE.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DELIVERY_PHASES.map((step) => (
                <div key={step.phase} className="bg-canvas-muted border border-ink p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] pb-3 mb-4 border-b border-[#D1CBD0]">
                    <span className="font-bold text-cobalt">{step.phase}</span>
                    <span className="text-stone">{step.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-dark leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Ethics, Compliance & Security Charter */}
          <section>
            <div className="mb-10">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-cobalt mb-2">
                04 // CORPORATE COMPLIANCE &amp; ETHICS CHARTER
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
                REGULATORY INTEGRITY &amp; INSTITUTIONAL STANDARDS.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 bg-canvas border border-ink shadow-tactile-sm">
                <div className="font-mono text-[10px] font-bold text-cobalt uppercase tracking-wider mb-2">
                  ANTI-CORRUPTION &amp; TRADE COMPLIANCE
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-ink mb-2">
                  U.S. FCPA &amp; OFAC ADHERENCE
                </h3>
                <p className="text-xs sm:text-sm text-stone-dark leading-relaxed">
                  All domestic and cross-border advisory mandates undergo conflict-of-interest and sanctions screening in full compliance with U.S. OFAC regulations, the Foreign Corrupt Practices Act (FCPA), and the UK Bribery Act.
                </p>
              </div>

              <div className="p-7 bg-canvas border border-ink shadow-tactile-sm">
                <div className="font-mono text-[10px] font-bold text-cobalt uppercase tracking-wider mb-2">
                  INFORMATION SECURITY &amp; PRIVACY
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-ink mb-2">
                  CPA, CCPA &amp; GDPR GOVERNANCE
                </h3>
                <p className="text-xs sm:text-sm text-stone-dark leading-relaxed">
                  Client briefs and engagement records are safeguarded under mutual NDAs, TLS 1.3 transport encryption, AES-256 storage encryption, and statutory data rights under Colorado, California, UK, and EU privacy laws.
                </p>
              </div>

              <div className="p-7 bg-canvas border border-ink shadow-tactile-sm">
                <div className="font-mono text-[10px] font-bold text-cobalt uppercase tracking-wider mb-2">
                  EQUAL OPPORTUNITY &amp; ACCESSIBILITY
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-ink mb-2">
                  MERIT, INCLUSION &amp; ADA STANDARDS
                </h3>
                <p className="text-xs sm:text-sm text-stone-dark leading-relaxed">
                  Triple Motive is committed to equal opportunity across all vendor, partner, and talent relationships without regard to protected status, and maintains WCAG 2.1 Level AA digital accessibility standards.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <InstitutionalFooter />
    </div>
  );
}
