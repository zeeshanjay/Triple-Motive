'use client';

import React from 'react';
import Link from 'next/link';
import CorporateColophon from './CorporateColophon';

export default function InstitutionalFooter() {
  return (
    <footer className="relative bg-canvas border-t-2 border-ink pt-16 pb-16 overflow-hidden">
      <div className="max-w-[1720px] mx-auto px-6 sm:px-12">
        {/* Executive Engagement Callout Banner */}
        <div className="mb-14 bg-canvas-muted border-2 border-ink p-8 sm:p-10 shadow-tactile flex flex-col lg:flex-row lg:items-center justify-between gap-8 print:hidden">
          <div className="max-w-[58ch]">
            <div className="font-mono text-[10px] text-cobalt font-bold uppercase tracking-[0.16em] mb-2">
              EXECUTIVE &amp; INSTITUTIONAL INQUIRIES
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-ink mb-2">
              ENGAGE WITH TRIPLE MOTIVE LEADERSHIP.
            </h2>
            <p className="text-sm text-stone-dark leading-relaxed">
              For strategic advisory mandates, corporate verification inquiries, or legal notices, contact our Denver headquarters directly or initiate a confidential consultation brief.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#dialogue"
              className="px-6 py-4 bg-ink text-canvas font-mono text-xs uppercase tracking-widest font-semibold hover:bg-cobalt transition-colors border border-ink shadow-tactile-sm"
            >
              INITIATE CONSULTATION →
            </Link>
            <a
              href="mailto:lisa@triplemotive.net"
              className="px-6 py-4 bg-canvas text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:border-cobalt hover:text-cobalt transition-colors border border-ink"
            >
              LISA@TRIPLEMOTIVE.NET
            </a>
          </div>
        </div>

        <CorporateColophon />
      </div>
    </footer>
  );
}
