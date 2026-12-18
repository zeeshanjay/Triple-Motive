import type { Metadata } from 'next';
import React from 'react';
import LegalDocumentLayout, { LegalSectionItem } from '@/components/legal/LegalDocumentLayout';

export const metadata: Metadata = {
  title: 'Accessibility & ADA Conformance Statement | TRIPLE MOTIVE',
  description:
    'Digital Accessibility Commitment, WCAG 2.1 Level AA Standards, Assistive Technology Compatibility, and ADA Title III Governance for Triple Motive.',
};

const ACCESSIBILITY_SECTIONS: LegalSectionItem[] = [
  { id: 'commitment-standard', number: '01', title: 'Institutional Commitment & Conformance Standard' },
  { id: 'architectural-measures', number: '02', title: 'Technical & Visual Accessibility Engineering' },
  { id: 'webgl-spatial-fallbacks', number: '03', title: '3D Spatial Graphics & Assistive Fallbacks' },
  { id: 'assistive-compatibility', number: '04', title: 'Browser & Assistive Technology Compatibility' },
  { id: 'ongoing-audits', number: '05', title: 'Continuous Testing & Remediation Governance' },
  { id: 'accommodation-contact', number: '06', title: 'Direct Accommodation & Feedback Desk' },
];

export default function AccessibilityPage() {
  return (
    <LegalDocumentLayout
      docCode="TM-ADA-2026.4"
      categoryLabel="COMPLIANCE // ACCESSIBILITY"
      titleMain="ACCESSIBILITY &"
      titleAccent="ADA CONFORMANCE."
      subtitle="Triple Motive is committed to ensuring our digital flagship, strategic monographs, and executive consultation channels are accessible to all visitors, including individuals utilizing screen readers, keyboard-only navigation, and assistive hardware."
      effectiveDate="January 1, 2026"
      lastReviewed="December 2026"
      jurisdiction="ADA Title III · WCAG 2.1 AA"
      executiveSummary="Our digital properties are engineered to conform substantially with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and align with Title III of the U.S. Americans with Disabilities Act (ADA) and Section 508 principles. This includes ultra-high typographic contrast (13.8:1 primary contrast ratio), semantic HTML5 landmarks, full keyboard operability, and automatic 2D/CSS fallbacks whenever 3D WebGL hardware acceleration is disabled or unsupported."
      sections={ACCESSIBILITY_SECTIONS}
    >
      {/* SECTION 01 */}
      <section id="commitment-standard" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 01
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            ADA TITLE III &amp; WCAG 2.1 LEVEL AA
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Institutional Commitment &amp; Conformance Standard
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            At Triple Motive, inclusive design is integral to authoritative brand architecture. We benchmark our public Digital Properties against the <strong>World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA</strong>, in alignment with the spirit and requirements of the <strong>United States Americans with Disabilities Act (ADA)</strong>, Section 508 of the Rehabilitation Act, and the European Accessibility Act (EAA).
          </p>
        </div>
      </section>

      {/* SECTION 02 */}
      <section id="architectural-measures" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 02
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            DESIGN &amp; ENGINEERING CONTROLS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Technical &amp; Visual Accessibility Engineering
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Our engineering team enforces the following accessibility specifications across our codebase:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>High-Contrast Editorial Palette:</strong> Primary ink typography (<code>#111111</code>) against our warm bone canvas (<code>#F2EFE9</code>) delivers a luminance contrast ratio exceeding <strong>13.8:1</strong>—surpassing both WCAG AA (4.5:1) and WCAG AAA (7:1) legibility thresholds.
            </li>
            <li>
              <strong>Keyboard Navigation &amp; Focus Rings:</strong> Interactive controls, menu overlays (including <code>Escape</code> key dismissal), diagnostic sliders, and consultation intake inputs support deterministic keyboard focus indicators.
            </li>
            <li>
              <strong>Semantic Landmarks &amp; ARIA Attributes:</strong> Pages utilize structured HTML5 landmarks (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>), descriptive image <code>alt</code> attributes, and explicit form labels.
            </li>
            <li>
              <strong>Responsive Viewport Scaling:</strong> Layouts reflow cleanly up to 200%+ browser zoom (`maximumScale: 5`) without horizontal text clipping.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 03 */}
      <section id="webgl-spatial-fallbacks" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 03
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            GRACEFUL DEGRADATION ARCHITECTURE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          3D Spatial Graphics &amp; Deterministic Fallbacks
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            While our Hero section incorporates an interactive 3D brand sculpture powered by WebGL, it is purely supplementary and never gates informational content or navigation. In locked-down institutional browsers, government terminal sandboxes, or assistive environments where GPU WebGL contexts are disabled, our runtime capability detector and React Error Boundary seamlessly render a clean, accessible 2D/CSS emblem representation with full descriptive text.
          </p>
        </div>
      </section>

      {/* SECTION 04 */}
      <section id="assistive-compatibility" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 04
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            SUPPORTED ENVIRONMENTS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Browser &amp; Assistive Technology Compatibility
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            The Digital Properties are designed to be compatible with current versions of major standards-compliant browsers (Microsoft Edge, Google Chrome, Apple Safari, Mozilla Firefox) paired with leading screen readers including Apple VoiceOver, NVDA, and JAWS. Print stylesheets are also embedded across all legal and governance pages so records can be exported cleanly to PDF or physical paper.
          </p>
        </div>
      </section>

      {/* SECTION 05 */}
      <section id="ongoing-audits" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 05
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            CONTINUOUS QUALITY ASSURANCE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Continuous Testing &amp; Remediation Governance
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            We conduct periodic accessibility evaluations whenever new interactive modules or editorial monographs are published, combining automated static/DOM checks with manual keyboard traversal testing to identify and remediate potential barriers promptly.
          </p>
        </div>
      </section>

      {/* SECTION 06 */}
      <section id="accommodation-contact" className="scroll-mt-32">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 06
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            DIRECT HUMAN ASSISTANCE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Direct Accommodation &amp; Accessibility Feedback Desk
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            If you encounter any difficulty accessing any portion of our Digital Properties, or require an alternative accessible format of any Triple Motive monograph, case study, or legal document, please contact our Denver headquarters directly:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 font-mono text-xs text-ink">
            <li>
              Electronic Mail:{' '}
              <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-bold underline">
                lisa@triplemotive.net
              </a>{' '}
              (Subject: <em>Accessibility Accommodation</em>)
            </li>
            <li>
              Direct Telephone:{' '}
              <a href="tel:+13032422757" className="font-bold hover:text-cobalt">
                +1 (303) 242-2757
              </a>{' '}
              (Monday – Friday, 08:30 – 17:30 MT)
            </li>
          </ul>
          <p>
            We aim to acknowledge all accessibility requests within one (1) business day and provide full assistance or alternative documentation at no cost.
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
