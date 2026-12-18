'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'tm_cookie_governance_v1';

interface ConsentState {
  essential: true;
  analytics: boolean;
  timestamp: string;
  gpcHonored: boolean;
}

export default function CookieGovernanceBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [gpcDetected, setGpcDetected] = useState(false);

  useEffect(() => {
    const nav = typeof navigator !== 'undefined' ? (navigator as Navigator & { globalPrivacyControl?: boolean }) : null;
    const hasGpc = Boolean(nav?.globalPrivacyControl);
    setGpcDetected(hasGpc);

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 900);
        return () => clearTimeout(timer);
      } else {
        const parsed = JSON.parse(saved) as ConsentState;
        setAnalyticsEnabled(hasGpc ? false : Boolean(parsed.analytics));
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      setShowDetails(true);
      setVisible(true);
    };
    window.addEventListener('open-cookie-preferences', handleOpen);
    return () => window.removeEventListener('open-cookie-preferences', handleOpen);
  }, []);

  const persistChoice = (analytics: boolean) => {
    const state: ConsentState = {
      essential: true,
      analytics: gpcDetected ? false : analytics,
      timestamp: new Date().toISOString(),
      gpcHonored: gpcDetected,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
    setAnalyticsEnabled(state.analytics);
    setVisible(false);
    setShowDetails(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie and Data Privacy Governance"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-[460px] z-50 bg-canvas border-2 border-ink p-5 sm:p-6 shadow-tactile-lg print:hidden"
    >
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D1CBD0]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cobalt" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ink">
            DATA &amp; COOKIE GOVERNANCE
          </span>
        </div>
        {gpcDetected ? (
          <span className="px-2 py-0.5 bg-cobalt text-canvas font-mono text-[9px] font-bold uppercase">
            GPC SIGNAL HONORED
          </span>
        ) : (
          <span className="font-mono text-[9px] text-stone uppercase">CPA &middot; CCPA &middot; GDPR</span>
        )}
      </div>

      <p className="text-xs text-ink-soft leading-relaxed mb-4">
        Triple Motive operates zero third-party ad-tech trackers and never sells personal data. We use strictly necessary storage for security and consent preferences, plus optional anonymized performance telemetry. Review our{' '}
        <Link href="/privacy" className="text-cobalt font-semibold underline hover:text-ink">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link href="/terms" className="text-cobalt font-semibold underline hover:text-ink">
          Terms
        </Link>
        .
      </p>

      {showDetails && (
        <div className="mb-4 p-3.5 bg-canvas-muted border border-[#D1CBD0] space-y-3 text-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] font-bold text-ink uppercase">
                01 // STRICTLY NECESSARY
              </div>
              <p className="text-[11px] text-stone-dark mt-0.5">
                Required for TLS security, WebGL capability routing, and storing this preference token.
              </p>
            </div>
            <span className="font-mono text-[10px] text-cobalt font-bold whitespace-nowrap">
              ALWAYS ON
            </span>
          </div>

          <div className="pt-2.5 border-t border-[#D1CBD0] flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] font-bold text-ink uppercase">
                02 // PERFORMANCE TELEMETRY
              </div>
              <p className="text-[11px] text-stone-dark mt-0.5">
                Aggregated diagnostics to optimize page responsiveness. Automatically disabled when GPC is active.
              </p>
            </div>
            <input
              type="checkbox"
              aria-label="Enable anonymized performance telemetry"
              disabled={gpcDetected}
              checked={gpcDetected ? false : analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="mt-1 w-4 h-4 accent-cobalt cursor-pointer"
            />
          </div>

          <div className="pt-2.5 border-t border-[#D1CBD0] flex items-start justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] font-bold text-stone uppercase">
                03 // AD-TECH &amp; DATA BROKERAGE
              </div>
              <p className="text-[11px] text-stone mt-0.5">
                Prohibited by Triple Motive corporate policy.
              </p>
            </div>
            <span className="font-mono text-[10px] text-stone font-bold whitespace-nowrap">
              DISABLED
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => persistChoice(true)}
          className="flex-1 px-3.5 py-2.5 bg-ink text-canvas font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-cobalt transition-colors border border-ink"
        >
          ACCEPT ALL
        </button>
        <button
          type="button"
          onClick={() => persistChoice(false)}
          className="flex-1 px-3.5 py-2.5 bg-canvas text-ink font-mono text-[10px] font-bold uppercase tracking-widest hover:border-cobalt hover:text-cobalt transition-colors border border-ink"
        >
          ESSENTIAL ONLY
        </button>
        {showDetails ? (
          <button
            type="button"
            onClick={() => persistChoice(analyticsEnabled)}
            className="w-full px-3.5 py-2 bg-cobalt text-canvas font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-ink transition-colors"
          >
            SAVE PREFERENCES
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowDetails(true)}
            className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-stone-dark hover:text-ink underline"
          >
            CONFIGURE
          </button>
        )}
      </div>
    </aside>
  );
}
