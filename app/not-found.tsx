import React from 'react';
import Link from 'next/link';
import EditorialHeader from '@/components/navigation/EditorialHeader';
import InstitutionalFooter from '@/components/footer/InstitutionalFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col justify-between">
      <EditorialHeader />

      <main className="pt-36 pb-24 px-6 sm:px-12 max-w-[1720px] w-full mx-auto">
        <div className="max-w-3xl bg-canvas-muted border-2 border-ink p-10 sm:p-14 shadow-tactile-lg">
          <div className="font-mono text-xs font-bold text-cobalt uppercase tracking-[0.16em] mb-4">
            HTTP 404 // DIRECTORY RECORD NOT FOUND
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight text-ink leading-[0.92] mb-6">
            REQUESTED RESOURCE <span className="text-cobalt">UNAVAILABLE.</span>
          </h1>
          <p className="text-base text-ink-soft leading-relaxed mb-8 max-w-[52ch]">
            The page or document reference you requested could not be located at this URL. Use our corporate directory links below to return to Triple Motive’s primary resources.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="px-6 py-4 bg-ink text-canvas font-mono text-xs uppercase tracking-widest font-semibold hover:bg-cobalt transition-colors border border-ink shadow-tactile-sm"
            >
              RETURN TO FLAGSHIP →
            </Link>
            <Link
              href="/about"
              className="px-6 py-4 bg-canvas text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:border-cobalt hover:text-cobalt transition-colors border border-ink"
            >
              CORPORATE PROFILE
            </Link>
          </div>
        </div>
      </main>

      <InstitutionalFooter />
    </div>
  );
}
