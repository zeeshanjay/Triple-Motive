import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import LegalDocumentLayout, { LegalSectionItem } from '@/components/legal/LegalDocumentLayout';

export const metadata: Metadata = {
  title: 'Global Privacy Policy & Data Protection Notice | TRIPLE MOTIVE',
  description:
    'Global Privacy Policy, Colorado Privacy Act (CPA), CCPA/CPRA, and GDPR/UK GDPR Data Protection Governance for Triple Motive (Denver, Colorado, United States).',
};

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  { id: 'controller-identity', number: '01', title: 'Data Controller Identity & Regulatory Scope' },
  { id: 'categories-collected', number: '02', title: 'Categories of Information Collected' },
  { id: 'purposes-legal-bases', number: '03', title: 'Purposes & Legal Bases of Processing' },
  { id: 'zero-sale-sharing', number: '04', title: 'Zero-Brokerage Covenant & Disclosure Rules' },
  { id: 'security-architecture', number: '05', title: 'Encryption & Enterprise Security Controls' },
  { id: 'cross-border-transfers', number: '06', title: 'International Transfers (US, UK & EEA)' },
  { id: 'retention-governance', number: '07', title: 'Data Retention & Archival Schedules' },
  { id: 'us-state-privacy', number: '08', title: 'U.S. State Rights (Colorado CPA & CCPA/CPRA)' },
  { id: 'gdpr-uk-rights', number: '09', title: 'EEA, UK & Swiss Data Subject Rights' },
  { id: 'cookies-gpc', number: '10', title: 'Cookies, Local Storage & GPC Signals' },
  { id: 'minors-policy', number: '11', title: 'B2B Scope & Protection of Minors' },
  { id: 'exercising-rights', number: '12', title: 'Exercising Privacy Rights & Appeals' },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      docCode="TM-DPA-2026.4"
      categoryLabel="PRIVACY // DATA PROTECTION"
      titleMain="GLOBAL PRIVACY &"
      titleAccent="DATA STEWARDSHIP."
      subtitle="Triple Motive treats client discretion and personal data stewardship as foundational pillars of brand trust. This Global Privacy Policy details how we collect, safeguard, process, and govern personal and corporate data across our Denver headquarters and international liaison desks."
      effectiveDate="January 1, 2026"
      lastReviewed="December 2026"
      jurisdiction="Colorado CPA · CCPA · GDPR"
      executiveSummary="Triple Motive collects only the corporate contact and strategic context information you voluntarily submit when initiating an executive consultation or subscribing to our research monographs, alongside minimal technical security telemetry. We never sell, rent, or broker personal data to third-party advertisers, we honor Global Privacy Control (GPC) signals automatically, and we store all inquiry records using TLS 1.3 transport security and AES-256 encryption at rest."
      sections={PRIVACY_SECTIONS}
    >
      {/* SECTION 01 */}
      <section id="controller-identity" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 01
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            CONTROLLER DOMICILE &amp; APPLICABILITY
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Data Controller Identity &amp; Regulatory Scope
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            For purposes of applicable United States federal and state data protection statutes—including the <strong>Colorado Privacy Act (CPA, C.R.S. § 6-1-1301 et seq.)</strong> and the <strong>California Consumer Privacy Act as amended by the CPRA (Cal. Civ. Code § 1798.100 et seq.)</strong>—as well as the <strong>European Union General Data Protection Regulation (Regulation (EU) 2016/679, &ldquo;GDPR&rdquo;)</strong> and the <strong>United Kingdom GDPR / Data Protection Act 2018</strong>, the data controller responsible for personal information processed via these Digital Properties is:
          </p>
          <div className="p-5 bg-canvas-muted border border-ink font-mono text-xs space-y-1">
            <div className="font-bold text-ink">TRIPLE MOTIVE — PRIVACY &amp; GOVERNANCE DESK</div>
            <div>Principal Place of Business: Denver, Colorado, United States</div>
            <div>
              Direct Compliance Contact:{' '}
              <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-semibold underline">
                lisa@triplemotive.net
              </a>{' '}
              | +1 (303) 242-2757
            </div>
          </div>
          <p>
            This Policy applies to visitors to our website, prospective corporate clients submitting briefs via our Executive Intake Desk, subscribers to our quarterly strategy monographs, and business representatives interacting with our Denver, New York, or London personnel.
          </p>
        </div>
      </section>

      {/* SECTION 02 */}
      <section id="categories-collected" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 02
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            DATA MINIMIZATION PRINCIPLE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Categories of Information Collected
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Adhering strictly to the principle of data minimization, Triple Motive collects only the information reasonably necessary to evaluate prospective advisory mandates, communicate with executive stakeholders, and secure our digital infrastructure:
          </p>
          <ul className="list-disc pl-6 space-y-2.5">
            <li>
              <strong>Executive Consultation Identifiers (Voluntarily Provided):</strong> Full name, organization or corporate entity name, corporate email address, optional direct telephone number, and strategic project context submitted via our intake form or direct email correspondence.
            </li>
            <li>
              <strong>Research Monograph Subscriptions (Voluntarily Provided):</strong> Business email address when opting into our quarterly brand strategy dispatches.
            </li>
            <li>
              <strong>Commercial Engagement Records:</strong> Billing coordinates, signatory titles, and contractual notices collected during onboarding under a formal Master Services Agreement.
            </li>
            <li>
              <strong>Essential Security &amp; Network Telemetry:</strong> Standard HTTP request headers, anonymized or transient IP routing metadata, browser user-agent capability checks (such as local WebGL rendering support), and consent preference states stored locally in your browser. We do <strong>not</strong> collect biometric identifiers, precise GPS geolocation, sensitive personal data, or consumer credit profiles through this website.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 03: STRUCTURED ENTERPRISE MATRIX */}
      <section id="purposes-legal-bases" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 03
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            STATUTORY PROCESSING REGISTER
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Purposes &amp; Legal Bases of Processing
        </h2>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed mb-6">
          Where GDPR, UK GDPR, or comparable statutory frameworks apply, we process personal data solely under the lawful bases mapped in our statutory processing schedule below:
        </p>

        <div className="overflow-x-auto border-2 border-ink bg-canvas shadow-tactile-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-ink text-canvas font-mono text-[10px] uppercase tracking-wider">
                <th className="p-3.5 border-r border-canvas/20">Processing Activity</th>
                <th className="p-3.5 border-r border-canvas/20">Data Categories</th>
                <th className="p-3.5 border-r border-canvas/20">GDPR / UK Legal Basis</th>
                <th className="p-3.5">Retention Horizon</th>
              </tr>
            </thead>
            <tbody className="text-xs font-sans divide-y divide-[#D1CBD0]">
              <tr>
                <td className="p-3.5 font-semibold text-ink border-r border-[#D1CBD0]">
                  Executive Consultation Intake &amp; Scoping
                </td>
                <td className="p-3.5 text-stone-dark border-r border-[#D1CBD0]">
                  Name, Organization, Email, Phone, Strategic Brief
                </td>
                <td className="p-3.5 font-mono text-[11px] text-ink border-r border-[#D1CBD0]">
                  Art. 6(1)(b) Pre-Contractual Steps &amp; Art. 6(1)(f) Legitimate B2B Interest
                </td>
                <td className="p-3.5 font-mono text-[11px] text-stone-dark">
                  24 months post-last interaction (unless converted to MSA)
                </td>
              </tr>
              <tr className="bg-canvas-muted/60">
                <td className="p-3.5 font-semibold text-ink border-r border-[#D1CBD0]">
                  Quarterly Monograph Dispatches
                </td>
                <td className="p-3.5 text-stone-dark border-r border-[#D1CBD0]">
                  Corporate Email Address
                </td>
                <td className="p-3.5 font-mono text-[11px] text-ink border-r border-[#D1CBD0]">
                  Art. 6(1)(a) Explicit Opt-In Consent
                </td>
                <td className="p-3.5 font-mono text-[11px] text-stone-dark">
                  Until unsubscribe / withdrawal of consent
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-ink border-r border-[#D1CBD0]">
                  Active Client Retainer &amp; Statutory Accounting
                </td>
                <td className="p-3.5 text-stone-dark border-r border-[#D1CBD0]">
                  Signatory Contacts, SOW Records, Tax &amp; Billing Ledgers
                </td>
                <td className="p-3.5 font-mono text-[11px] text-ink border-r border-[#D1CBD0]">
                  Art. 6(1)(b) Contract Performance &amp; Art. 6(1)(c) U.S. Tax/Legal Obligation
                </td>
                <td className="p-3.5 font-mono text-[11px] text-stone-dark">
                  7 years post-contract completion (IRS / Colorado statutory standard)
                </td>
              </tr>
              <tr className="bg-canvas-muted/60">
                <td className="p-3.5 font-semibold text-ink border-r border-[#D1CBD0]">
                  Infrastructure Security, Abuse Prevention &amp; Consent Logs
                </td>
                <td className="p-3.5 text-stone-dark border-r border-[#D1CBD0]">
                  Edge Request Logs, Local Consent Preference Token
                </td>
                <td className="p-3.5 font-mono text-[11px] text-ink border-r border-[#D1CBD0]">
                  Art. 6(1)(f) Network Security &amp; Art. 6(1)(c) Compliance Accountability
                </td>
                <td className="p-3.5 font-mono text-[11px] text-stone-dark">
                  30–90 days rolling security logs; 12 months local consent token
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 04 */}
      <section id="zero-sale-sharing" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 04
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            STRICT NON-MONETIZATION OF DATA
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Zero-Brokerage Covenant &amp; Controlled Sub-Processor Disclosures
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            <strong>We Never Sell or Share Personal Data for Cross-Context Behavioral Advertising:</strong> Triple Motive does not sell personal information, does not monetize visitor data through ad-tech exchanges, and has not sold or shared personal information of any individual or corporate contact in the preceding twelve (12) months.
          </p>
          <p>
            Personal information is disclosed exclusively on a strict need-to-know basis to: (a) authorized Triple Motive managing partners and senior strategists bound by confidentiality obligations; (b) vetted infrastructure sub-processors providing cloud hosting, edge security, and encrypted database persistence under binding Data Processing Addenda (DPAs); and (c) competent judicial, regulatory, or governmental authorities only when compelled by valid legal process under United States or Colorado law.
          </p>
        </div>
      </section>

      {/* SECTION 05 */}
      <section id="security-architecture" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 05
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            TECHNICAL &amp; ORGANIZATIONAL SAFEGUARDS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Encryption &amp; Enterprise Security Controls
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Triple Motive deploys multi-layered administrative, technical, and physical safeguards aligned with industry standards to protect prospective client records against unauthorized access, alteration, or destruction:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-canvas-muted border border-[#D1CBD0]">
              <div className="font-mono text-[10px] font-bold text-cobalt uppercase mb-1">TRANSPORT &amp; AT-REST CRYPTOGRAPHY</div>
              <p className="text-xs text-stone-dark leading-relaxed">
                All client-to-server transmissions enforce HTTPS/TLS 1.3 with HTTP Strict Transport Security (HSTS). Stored consultation records are encrypted at rest using AES-256 on SOC 2 Type II certified cloud infrastructure.
              </p>
            </div>
            <div className="p-4 bg-canvas-muted border border-[#D1CBD0]">
              <div className="font-mono text-[10px] font-bold text-cobalt uppercase mb-1">ROW-LEVEL SECURITY &amp; ACCESS CONTROL</div>
              <p className="text-xs text-stone-dark leading-relaxed">
                Database tables enforce strict Row-Level Security (RLS) policies preventing public read enumeration, paired with multi-factor authentication (MFA) and least-privilege partner access controls.
              </p>
            </div>
          </div>
          <p>
            In the unlikely event of a security breach affecting personal data, Triple Motive maintains an incident response protocol designed to notify affected individuals and applicable regulators (including under C.R.S. § 6-1-716 in Colorado and GDPR Art. 33/34 where applicable) within statutory timeframes.
          </p>
        </div>
      </section>

      {/* SECTION 06 */}
      <section id="cross-border-transfers" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 06
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            TRANSATLANTIC DATA GOVERNANCE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          International Data Transfers (United States, UK &amp; EEA)
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Triple Motive is headquartered in the <strong>United States (Denver, Colorado)</strong>. If you access our Digital Properties or submit an executive consultation brief from the United Kingdom, the European Economic Area (EEA), Switzerland, or another jurisdiction outside the United States, your information will be transferred to and processed in the United States.
          </p>
          <p>
            For transfers originating from the EEA, UK, or Switzerland, we rely on recognized legal transfer mechanisms—including the European Commission’s <strong>Standard Contractual Clauses (SCCs)</strong>, the UK International Data Transfer Addendum (IDTA), and cloud infrastructure providers certified under the <strong>EU-U.S. Data Privacy Framework (DPF)</strong> and UK Extension—supplemented by strong cryptographic protections.
          </p>
        </div>
      </section>

      {/* SECTION 07 */}
      <section id="retention-governance" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 07
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            LIFECYCLE HYGIENE
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Data Retention &amp; Secure Archival Schedules
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            We retain personal data only for as long as necessary to fulfill the legitimate corporate purposes outlined in Article 03, satisfy statutory accounting or tax audit requirements, or honor ongoing non-disclosure obligations. Upon expiration of the applicable retention period—or earlier upon verified deletion request where no overriding statutory retention mandate applies—records are permanently purged or irreversibly anonymized.
          </p>
        </div>
      </section>

      {/* SECTION 08 */}
      <section id="us-state-privacy" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 08
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            COLORADO CPA &amp; CALIFORNIA CCPA/CPRA DISCLOSURES
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          United States State Privacy Rights (Colorado, California &amp; Peer States)
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Residents of <strong>Colorado</strong> (under the Colorado Privacy Act), <strong>California</strong> (under CCPA/CPRA), Virginia, Connecticut, Texas, Oregon, and other U.S. states with comprehensive privacy statutes are afforded specific enforceable rights, subject to statutory exceptions:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Right to Confirm &amp; Access / Data Portability:</strong> Confirm whether we process your personal data and obtain a portable copy of the specific pieces of information collected.</li>
            <li><strong>Right to Correction:</strong> Request correction of inaccurate personal contact or corporate record attributes.</li>
            <li><strong>Right to Deletion:</strong> Request permanent erasure of personal information provided to us.</li>
            <li><strong>Right to Opt-Out of Sale, Targeted Advertising &amp; Profiling:</strong> While you hold the statutory right to opt out, Triple Motive <strong>does not engage</strong> in the sale of personal data, cross-context behavioral targeted advertising, or automated profiling producing legal effects.</li>
            <li><strong>Non-Discrimination Guarantee:</strong> Triple Motive will never discriminate against or degrade service quality for any individual exercising statutory privacy rights.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 09 */}
      <section id="gdpr-uk-rights" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 09
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            EUROPEAN &amp; UK DATA SUBJECT PROTECTIONS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          EEA, United Kingdom &amp; Swiss Data Subject Rights
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            If you are located in the EEA, United Kingdom, or Switzerland, you hold the right under Articles 15–22 of the GDPR / UK GDPR to request access, rectification, erasure (&ldquo;right to be forgotten&rdquo;), restriction of processing, data portability, and to object to processing based on legitimate interests, as well as to withdraw consent at any time without affecting prior lawful processing. You also have the right to lodge a complaint with your local supervisory authority—such as the UK Information Commissioner’s Office (ICO) or your national EU Data Protection Authority—though we welcome the opportunity to resolve any concern directly first.
          </p>
        </div>
      </section>

      {/* SECTION 10 */}
      <section id="cookies-gpc" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 10
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            COOKIE GOVERNANCE &amp; UNIVERSAL OPT-OUT MECHANISMS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Cookies, Local Storage &amp; Global Privacy Control (GPC)
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Our Digital Properties are engineered to operate without invasive third-party advertising pixels or cross-site tracking beacons. We utilize strictly necessary client-side storage (such as storing your Cookie Governance preference token in <code>localStorage</code> so you are not repeatedly prompted) and respect browser-transmitted <strong>Global Privacy Control (GPC)</strong> universal opt-out signals automatically in full compliance with Colorado Privacy Act Rule 4 CCR 904-3 and CCPA regulations. You may review or adjust your preferences at any time via the <em>Cookie Governance</em> control in our site footer.
          </p>
        </div>
      </section>

      {/* SECTION 11 */}
      <section id="minors-policy" className="scroll-mt-32 pb-10 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-ink text-canvas font-mono text-[11px] font-bold">
            ARTICLE 11
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            ENTERPRISE AUDIENCE RESTRICTION
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          B2B Enterprise Scope &amp; Protection of Minors
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            Triple Motive’s services and Digital Properties are designed exclusively for corporate executives, institutional decision-makers, and commercial enterprises. We do not knowingly solicit or collect personal information from individuals under sixteen (16) years of age. If we learn that information from a minor has been inadvertently submitted, we will purge it immediately.
          </p>
        </div>
      </section>

      {/* SECTION 12 */}
      <section id="exercising-rights" className="scroll-mt-32">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-2.5 py-0.5 bg-cobalt text-canvas font-mono text-[11px] font-bold">
            ARTICLE 12
          </span>
          <span className="font-mono text-xs text-stone uppercase tracking-wider">
            VERIFICATION, RESPONSE SLA &amp; COLORADO APPEALS
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink mb-4">
          Exercising Your Privacy Rights &amp; Appeal Process
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            To submit an access, correction, portability, or deletion request—or to pose any question regarding our data governance practices—contact our Privacy &amp; Compliance Desk by emailing <a href="mailto:lisa@triplemotive.net" className="text-cobalt font-semibold underline">lisa@triplemotive.net</a> (Subject: <em>Privacy Rights Request</em>) or calling <a href="tel:+13032422757" className="text-ink font-semibold hover:text-cobalt">+1 (303) 242-2757</a>.
          </p>
          <p>
            <strong>Verification &amp; Response Timeline:</strong> To protect confidential client records from unauthorized disclosure, we verify requests by confirming control of the corporate email address associated with the record. We respond to all verifiable requests within <strong>thirty (30) days</strong> (and never later than the forty-five (45) day statutory ceiling under the Colorado Privacy Act and CCPA).
          </p>
          <p>
            <strong>Right to Appeal (Colorado &amp; U.S. State Residents):</strong> If we decline to take action on a request based on a statutory exemption, you may appeal our determination within thirty (30) days by replying with the subject line <em>Privacy Determination Appeal</em>. Our Managing Partner will issue a written decision within forty-five (45) days. If an appeal is denied, Colorado residents may contact the Office of the Colorado Attorney General at <code>coag.gov</code>. For broader commercial terms, see our{' '}
            <Link href="/terms" className="text-cobalt font-semibold underline hover:text-ink">
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
