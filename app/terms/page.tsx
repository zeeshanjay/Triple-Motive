import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import LegalDocumentLayout, { LegalSectionItem } from '@/components/legal/LegalDocumentLayout';

export const metadata: Metadata = {
  title: 'Terms of Service & Engagement Framework | TRIPLE MOTIVE',
  description:
    'Official Terms of Service, Intellectual Property Governance, Confidentiality Covenants, and Commercial Engagement Framework for Triple Motive (Denver, Colorado, USA).',
};

const TERMS_SECTIONS: LegalSectionItem[] = [
  { id: 'acceptance-scope', number: '01', title: 'Acceptance of Terms & Corporate Scope' },
  { id: 'advisory-engagement', number: '02', title: 'Relationship to Master Services Agreements' },
  { id: 'intellectual-property', number: '03', title: 'Intellectual Property & Proprietary Frameworks' },
  { id: 'confidentiality-nda', number: '04', title: 'Confidentiality & Pre-Engagement Briefs' },
  { id: 'permitted-use', number: '05', title: 'Permitted Use & Prohibited Conduct' },
  { id: 'export-sanctions-ethics', number: '06', title: 'U.S. Trade Compliance, OFAC & Anti-Corruption' },
  { id: 'commercial-governance', number: '07', title: 'Fees, Retainers & Deliverable Transfer' },
  { id: 'case-studies-disclaimers', number: '08', title: 'Empirical Case Disclosures & Warranties' },
  { id: 'limitation-liability', number: '09', title: 'Limitation of Liability & Indemnification' },
  { id: 'third-party-infrastructure', number: '10', title: 'Third-Party Infrastructure & External Links' },
  { id: 'dmca-copyright', number: '11', title: 'DMCA Copyright Policy & Designated Agent' },
  { id: 'governing-law-disputes', number: '12', title: 'Colorado Governing Law & Dispute Resolution' },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocumentLayout
      docCode="TM-MSA-2026.4"
      categoryLabel="LEGAL // TERMS OF SERVICE"
      titleMain="TERMS OF SERVICE &"
      titleAccent="ENGAGEMENT."
      subtitle="These Terms of Service govern access to Triple Motive’s digital properties, executive research monographs, interactive diagnostic tools, and pre-contractual consultation intake channels operated from our headquarters in Denver, Colorado, United States."
      effectiveDate="January 1, 2026"
      lastReviewed="December 2026"
      jurisdiction="State of Colorado, USA"
      executiveSummary="By accessing triplemotive.net or submitting an executive consultation brief, you agree to respect Triple Motive’s intellectual property, refrain from unauthorized scraping or misuse, and comply with applicable U.S. and international commercial laws. Formal client advisory mandates are governed by a dedicated bilateral Master Services Agreement (MSA) and Statement of Work (SOW), while all prospective client inquiries submitted through our intake desk are protected under strict pre-engagement confidentiality standards."
      sections={TERMS_SECTIONS}
    >
      {/* SECTION 01 */}
      <section id="acceptance-scope" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 01
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            BINDING AGREEMENT &amp; AUTHORITY
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Acceptance of Terms &amp; Corporate Scope
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you—whether acting in an individual capacity or on behalf of a corporation, partnership, institutional investor, government agency, or other legal entity (&ldquo;Visitor,&rdquo; &ldquo;Prospective Client,&rdquo; or &ldquo;you&rdquo;)—and <strong>Triple Motive</strong> (&ldquo;Triple Motive,&rdquo; &ldquo;the Consultancy,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), headquartered in Denver, Colorado, United States, concerning your access to and use of our website, publications, interactive frameworks, and executive communication channels (collectively, the &ldquo;Digital Properties&rdquo;).
          </p>
          <p>
            If you are accessing the Digital Properties or submitting a strategic brief on behalf of a business or corporate entity, you represent and warrant that you hold full corporate authority to bind that organization to these Terms. If you do not agree with all provisions set forth herein, you must discontinue use of the Digital Properties immediately.
          </p>
        </div>
      </section>

      {/* SECTION 02 */}
      <section id="advisory-engagement" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 02
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            SEPARATION OF PUBLIC ACCESS &amp; BILATERAL RETAINERS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Relationship to Master Services Agreements (MSA)
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Content presented on the Digital Properties—including our interactive Marketing-versus-Branding spectrum diagnostics, the Four Pillars of Brand Trust blueprint, research monographs, and audited case summaries—is provided for general informational and executive evaluation purposes only. Accessing this website or transmitting an initial consultation inquiry does not, by itself, establish an agency-client relationship, fiduciary duty, partnership, or joint venture.
          </p>
          <p>
            All formal strategic brand advisory, market repositioning, verbal and visual identity engineering, social ecosystem architecture, and custom digital development engagements are governed exclusively by a written, bilaterally executed <strong>Master Services Agreement (&ldquo;MSA&rdquo;)</strong> and one or more project-specific <strong>Statements of Work (&ldquo;SOW&rdquo;)</strong> signed by an authorized Managing Partner of Triple Motive. In the event of any conflict between these public website Terms and an executed MSA or SOW, the terms of the executed MSA and SOW shall prevail in full.
          </p>
        </div>
      </section>

      {/* SECTION 03 */}
      <section id="intellectual-property" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 03
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            PROPRIETARY METHODOLOGY &amp; TRADEMARKS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Intellectual Property &amp; Proprietary Frameworks
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Unless otherwise indicated, the Digital Properties and all constituent assets—including the <strong>TRIPLE MOTIVE</strong> wordmark, the interlocking geometric TM monogram emblem, 3D WebGL sculptural geometry, proprietary strategic methodologies (&ldquo;Relational Architecture,&rdquo; &ldquo;The Cognitive Shift Matrix,&rdquo; &ldquo;Four Pillars of Unassailable Brand Trust,&rdquo; and &ldquo;The Triple Motive Acid Test&rdquo;), editorial copy, custom software code, typography pairings, and visual layouts—are owned or licensed by Triple Motive and protected under United States federal copyright law (17 U.S.C. § 101 et seq.), the Lanham Act (15 U.S.C. § 1051 et seq.), trade dress doctrines, and international intellectual property treaties.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-ink-soft">
            <li>
              <strong>Limited Evaluation License:</strong> We grant prospective corporate clients, institutional partners, and regulatory reviewers a limited, revocable, non-exclusive, non-transferable license to view, download, and print portions of the Digital Properties solely for internal business evaluation and due diligence.
            </li>
            <li>
              <strong>Reservation of Agency Background IP:</strong> Under client engagements, Triple Motive retains ownership of pre-existing diagnostic tools, strategic frameworks, and generalized analytical models, while custom client brand assets and deliverables transfer upon full payment in accordance with the governing SOW.
            </li>
            <li>
              <strong>AI Training &amp; Commercial Replication Prohibition:</strong> No portion of our editorial text, brand strategy theses, case architectures, or visual identity elements may be ingested into machine-learning training datasets, republished, resold, or adapted by competing agencies without express written authorization.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 04 */}
      <section id="confidentiality-nda" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 04
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            PROSPECTIVE CLIENT DISCRETION
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Confidentiality &amp; Pre-Engagement Brief Protection
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Triple Motive recognizes that executive teams frequently contact us during sensitive corporate inflection points—including pre-announcement fundraising rounds, mergers and acquisitions, category entries, or enterprise rebranding initiatives.
          </p>
          <p>
            All business context, strategic timelines, organizational data, and contact details voluntarily submitted through our Confidential Executive Intake Desk or via direct correspondence to <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-semibold underline">lisa@triplemotive.net</a> are safeguarded strictly for internal partner evaluation, conflict-of-interest screening, and consultation scoping. We do not disclose prospective client identities or strategic briefs to third parties. Prior to exchanging proprietary financial models, unreleased product roadmaps, or trade secrets, Triple Motive executes a formal bilateral <strong>Mutual Non-Disclosure Agreement (MNDA)</strong>.
          </p>
        </div>
      </section>

      {/* SECTION 05 */}
      <section id="permitted-use" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 05
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            SECURITY &amp; ACCEPTABLE CONDUCT
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Permitted Use &amp; Prohibited Conduct
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            As a condition of accessing the Digital Properties, you covenant that you shall not directly or indirectly:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-canvas-muted border border-[#D1CBD0]">
              <div className="font-mono text-[10px] font-bold text-ink uppercase mb-1">05.A // UNAUTHORIZED EXTRACTION</div>
              <p className="text-xs text-stone-dark leading-relaxed">
                Deploy automated crawlers, headless scrapers, or data-harvesting scripts (excluding standard search engine indexing compliant with our <code>robots.txt</code>) to extract source code, 3D geometries, or copy.
              </p>
            </div>
            <div className="p-4 bg-canvas-muted border border-[#D1CBD0]">
              <div className="font-mono text-[10px] font-bold text-ink uppercase mb-1">05.B // INFRASTRUCTURE TAMPERING</div>
              <p className="text-xs text-stone-dark leading-relaxed">
                Probe, scan, flood, or test the vulnerability of our application endpoints, API intake routes, or encrypted database layers without written security authorization.
              </p>
            </div>
            <div className="p-4 bg-canvas-muted border border-[#D1CBD0]">
              <div className="font-mono text-[10px] font-bold text-ink uppercase mb-1">05.C // MISREPRESENTATION</div>
              <p className="text-xs text-stone-dark leading-relaxed">
                Impersonate any corporate officer, falsify organizational affiliation in consultation intake submissions, or falsely claim partnership or endorsement by Triple Motive.
              </p>
            </div>
            <div className="p-4 bg-canvas-muted border border-[#D1CBD0]">
              <div className="font-mono text-[10px] font-bold text-ink uppercase mb-1">05.D // UNLAWFUL PAYLOADS</div>
              <p className="text-xs text-stone-dark leading-relaxed">
                Transmit malicious code, unsolicited commercial spam, or unlawful material through our contact endpoints or electronic mail infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 */}
      <section id="export-sanctions-ethics" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 06
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            U.S. FEDERAL &amp; INTERNATIONAL REGULATORY COMPLIANCE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          U.S. Trade Compliance, OFAC Sanctions &amp; Anti-Corruption
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            As a United States consultancy domiciled in the State of Colorado with cross-border operations spanning North America and the United Kingdom/Europe, Triple Motive maintains strict adherence to U.S. federal and international regulatory frameworks:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-ink-soft">
            <li>
              <strong>OFAC &amp; Export Control Compliance:</strong> You represent and warrant that neither you nor the organization you represent (nor any beneficial owner owning 50% or more thereof) is located in a comprehensively sanctioned jurisdiction, or listed on the U.S. Department of the Treasury’s Office of Foreign Assets Control (OFAC) Specially Designated Nationals and Blocked Persons List (SDN), the U.S. Department of Commerce Entity List, or UK HM Treasury / EU consolidated sanctions lists.
            </li>
            <li>
              <strong>Anti-Bribery &amp; FCPA Standards:</strong> Triple Motive operates under a zero-tolerance policy toward bribery, kickbacks, and corrupt practices in full compliance with the U.S. Foreign Corrupt Practices Act of 1977 (15 U.S.C. § 78dd-1 et seq.) and the UK Bribery Act 2010.
            </li>
            <li>
              <strong>Ethical Mandate Screening:</strong> We reserve the unrestricted right to decline advisory engagements involving deceptive consumer practices, unlawful financial schemes, or activities contrary to U.S. federal or state law.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 07 */}
      <section id="commercial-governance" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 07
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            COMMERCIAL STRUCTURE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Fees, Retainers &amp; Deliverable Transfer Governance
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            No fees are charged merely for accessing the Digital Properties or requesting an initial fit evaluation. When a prospective client formally commissions Triple Motive, commercial terms—including milestone schedules, strategic retainers, currency denomination (typically USD), invoicing terms, tax treatment, and intellectual property assignment triggers—are specified in the applicable SOW. Unless expressly modified in writing, title and license rights to final client-specific brand and digital deliverables vest upon full settlement of undisputed invoices for the corresponding engagement phase.
          </p>
        </div>
      </section>

      {/* SECTION 08 */}
      <section id="case-studies-disclaimers" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 08
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            PERFORMANCE DISCLOSURES &amp; STATUTORY DISCLAIMERS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Empirical Case Study Disclosures &amp; Disclaimer of Warranties
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            <strong>Historical Performance Metrics:</strong> Case studies, enterprise valuation figures, customer lifetime value (LTV) expansions, inbound deal-flow percentages, and client testimonials featured on the Digital Properties reflect specific historical engagements and client-reported outcomes under distinct market conditions. Certain client identifiers or proprietary operational details may be anonymized or aggregated where required by client confidentiality covenants. Historical outcomes do not constitute a guarantee, warranty, or projection that any future client will achieve identical financial, fundraising, or commercial metrics.
          </p>
          <p className="p-4 bg-canvas-muted border-l-4 border-ink font-mono text-xs text-ink leading-relaxed">
            THE DIGITAL PROPERTIES AND ALL INFORMATIONAL CONTENT ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, OR NON-INFRINGEMENT, TO THE FULLEST EXTENT PERMITTED UNDER COLORADO AND UNITED STATES LAW.
          </p>
        </div>
      </section>

      {/* SECTION 09 */}
      <section id="limitation-liability" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 09
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            RISK ALLOCATION
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Limitation of Liability &amp; Indemnification
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            To the maximum extent permitted by applicable law, in no event shall Triple Motive, its managing partners, directors, principals, employees, or affiliates be liable for any indirect, incidental, consequential, special, exemplary, or punitive damages—including loss of revenue, anticipated profits, goodwill, or business interruption—arising out of or relating to your use of, or inability to access, the public Digital Properties, whether based on warranty, contract, tort (including negligence), or any other legal theory.
          </p>
          <p>
            For claims arising solely out of public website usage (unrelated to an active MSA, which contains its own negotiated liability caps), Triple Motive’s aggregate cumulative liability shall not exceed One Hundred United States Dollars (USD $100.00). You agree to indemnify and hold harmless Triple Motive from third-party claims, damages, and reasonable attorneys’ fees resulting from your breach of these Terms or violation of applicable law.
          </p>
        </div>
      </section>

      {/* SECTION 10 */}
      <section id="third-party-infrastructure" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 10
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            CLOUD PROVIDERS &amp; EXTERNAL REFERENCES
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Third-Party Infrastructure &amp; External Links
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Our Digital Properties utilize enterprise-grade cloud hosting, edge content delivery, and encrypted database infrastructure, and may contain references or hyperlinks to third-party resources. Triple Motive does not control independent third-party websites and assumes no responsibility for their external policies or availability. For complete details on how our vetted sub-processors safeguard personal data, please review our{' '}
            <Link href="/privacy" className="text-cobalt font-semibold underline hover:text-ink">
              Global Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>

      {/* SECTION 11 */}
      <section id="dmca-copyright" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 11
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            17 U.S.C. § 512 COMPLIANCE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Digital Millennium Copyright Act (DMCA) Policy
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Triple Motive respects the intellectual property rights of creators and institutions worldwide. In accordance with the Digital Millennium Copyright Act of 1998 (17 U.S.C. § 512), notifications of claimed copyright infringement must be submitted in writing to our Designated Copyright Contact at <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-semibold underline">lisa@triplemotive.net</a> (Subject: <em>DMCA Statutory Notice</em>) and include: (a) an electronic or physical signature of the authorized rights holder; (b) identification of the copyrighted work; (c) specific URL location of the material in question; (d) complete contact details; and (e) a statement under penalty of perjury of good-faith belief and authorization.
          </p>
        </div>
      </section>

      {/* SECTION 12 */}
      <section id="governing-law-disputes" className="scroll-mt-32">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 12
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            JURISDICTION, VENUE &amp; SEVERABILITY
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Colorado Governing Law, Venue &amp; Dispute Resolution
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            <strong>Governing Law:</strong> These Terms and any dispute arising out of or related to the Digital Properties shall be governed by and construed in accordance with the internal laws of the <strong>State of Colorado</strong> and applicable federal laws of the <strong>United States of America</strong>, without giving effect to any choice-of-law or conflict-of-law rules.
          </p>
          <p>
            <strong>Good-Faith Executive Negotiation &amp; Venue:</strong> Prior to initiating formal legal proceedings, the parties agree to attempt in good faith to resolve any controversy through executive consultation by delivering written notice to Triple Motive’s Denver headquarters. To the extent any dispute is not resolved within thirty (30) calendar days, exclusive jurisdiction and venue shall lie in the state or federal courts located in the <strong>City and County of Denver, State of Colorado</strong>, and each party irrevocably consents to personal jurisdiction therein—provided that Triple Motive may seek immediate injunctive or equitable relief in any court of competent jurisdiction to protect its intellectual property or confidential information.
          </p>
          <p>
            <strong>Severability &amp; Entire Agreement:</strong> If any provision of these Terms is held unenforceable by a court of competent jurisdiction, such provision shall be reformed strictly to the extent necessary to render it enforceable, and all remaining provisions shall remain in full force and effect. We may update these Terms periodically to reflect legal or operational developments; updates become effective upon posting with an updated Statutory Review date.
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
