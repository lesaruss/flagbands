"use client";

// "Your privacy choices" (canon canon-analytics-standard v2, Sean 2026-11-30). Copied from lesaruss.com components/PrivacyChoices.tsx
// (repo lesaruss/lesaruss-universe). This site runs Google Analytics only (round 2, 2026-12-02), so the switch turns analytics off
// and back on for this browser. It talks to public/analytics.js through window.lsAdsState and lsConsent.
import { useEffect, useState, type CSSProperties } from "react";

type State = { gpc: boolean; zone: boolean; consent: string | null; analyticsOk: boolean };
type Measure = { lsAdsState?: () => State; lsConsent?: (v: string) => void };

export default function PrivacyChoices({ buttonStyle }: { buttonStyle?: CSSProperties }) {
  const [state, setState] = useState<State | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let n = 0;
    const w = window as unknown as Measure;
    const t = setInterval(() => {
      if (w.lsAdsState || n++ > 20) {
        clearInterval(t);
        setState(w.lsAdsState ? w.lsAdsState() : null);
        setReady(true);
      }
    }, 250);
    return () => clearInterval(t);
  }, []);

  const on = !!state && state.analyticsOk;
  const text = !ready
    ? "Checking this browser..."
    : !state
      ? "Google Analytics is not running on this browser."
      : on
        ? "Google Analytics is on for this browser."
        : "Google Analytics is off on this browser.";

  function toggle() {
    const w = window as unknown as Measure;
    if (!w.lsConsent || !w.lsAdsState) return;
    w.lsConsent(on ? "denied" : "granted");
    setState(w.lsAdsState());
  }

  return (
    <>
      <p aria-live="polite" style={{ fontWeight: 700 }}>{text}</p>
      {ready && state && (
        <p>
          <button
            type="button"
            onClick={toggle}
            style={{
              fontFamily: "inherit",
              fontWeight: 800,
              fontSize: 15,
              lineHeight: 1,
              padding: "12px 18px",
              border: "3px solid #1a1a1a",
              borderRadius: 8,
              background: on ? "#ffffff" : "#1a1a1a",
              color: on ? "#1a1a1a" : "#ffffff",
              cursor: "pointer",
              ...buttonStyle,
            }}
          >
            {on ? "Turn off Google Analytics" : "Turn Google Analytics back on"}
          </button>
        </p>
      )}
      {ready && state?.gpc && (
        <p>Your browser sends Global Privacy Control. We honor it: nothing here is used for advertising.</p>
      )}
    </>
  );
}
