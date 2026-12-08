"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Loader2 } from "lucide-react";
import { PRI_WAIVER_CHECKBOX, PRI_WAIVER_TEXT } from "@/lib/content/pri-waiver";

// The one-time waiver (owner, Tony, 2026-12-08) that replaced the safety hold: shown before a
// medicine card or the assessment opens, with a single "I understand and agree" checkbox. The
// parent stores the choice in localStorage (`pri-waiver-v1`) so it is not shown again in that
// browser. Nothing is sent anywhere: no initials, no personal data. The full text is at /disclaimer.
//
// Accessibility: focus moves to the checkbox when it opens, Tab and Shift+Tab stay inside it, the
// page behind it is made `inert` (every sibling along the path to <body>), and focus goes back to
// whatever opened it when it closes. Escape does nothing on purpose: the waiver is required, so it
// stays open and focus stays inside it.
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function DisclaimerGate({ onConsent }: { onConsent: () => void }) {
  const [agreed, setAgreed] = useState(false);
  const [saving, setSaving] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const checkboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const made: HTMLElement[] = [];
    // Make everything outside the dialog inert: the siblings of the dialog and of each ancestor.
    for (let node: HTMLElement | null = dialog; node && node !== document.body; node = node.parentElement) {
      for (const sibling of Array.from(node.parentElement?.children ?? [])) {
        if (sibling !== node && sibling instanceof HTMLElement && !sibling.hasAttribute("inert") && sibling.tagName !== "SCRIPT") {
          sibling.setAttribute("inert", "");
          made.push(sibling);
        }
      }
    }
    checkboxRef.current?.focus();
    return () => {
      made.forEach((el) => el.removeAttribute("inert"));
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      return;
    }
    if (e.key !== "Tab") return;
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !dialogRef.current?.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !dialogRef.current?.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  };

  const handleConsent = () => {
    if (!agreed || saving) return;
    setSaving(true);
    onConsent();
  };

  return (
    <div className="fixed inset-0 z-300 flex items-center justify-center overflow-y-auto bg-pri-ink/92 p-4 backdrop-blur-md">
      <div ref={dialogRef} onKeyDown={handleKeyDown} role="dialog" aria-modal="true" aria-labelledby="pri-waiver-title" className="max-h-[92vh] w-full max-w-160 overflow-y-auto bg-pri-parchment px-6 py-8 sm:px-8 sm:py-10">
        <div className="mb-6 text-center">
          <AlertTriangle className="mx-auto mb-3 size-9 text-pri-purple" />
          <h2 id="pri-waiver-title" className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-extrabold tracking-tight text-pri-ink">Before You Go In</h2>
        </div>

        <p className="mb-4 border-l-4 border-pri-purple bg-pri-purple/8 p-5 text-[.95rem] leading-[1.7] text-pri-brown">{PRI_WAIVER_TEXT}</p>
        <p className="mb-6 text-xs leading-[1.6] text-pri-tan">
          Full text: <Link href="/disclaimer" className="underline">Disclaimer</Link> and <Link href="/terms" className="underline">Terms</Link>.
        </p>

        <div className="border-t-2 border-pri-border pt-6">
          <label className="mb-5 flex cursor-pointer items-start gap-3">
            <input ref={checkboxRef} type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 size-5 accent-pri-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pri-purple" />
            <span className="text-[.95rem] leading-[1.6] font-semibold text-pri-ink">{PRI_WAIVER_CHECKBOX}</span>
          </label>

          <button
            onClick={handleConsent}
            disabled={!agreed || saving}
            className={`inline-flex w-full items-center justify-center gap-2 px-8 py-4 text-center text-sm font-bold tracking-[0.05em] uppercase transition-colors ${agreed || saving ? "bg-pri-purple text-pri-cream" : "bg-pri-border text-pri-tan"}`}
          >
            {saving && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
