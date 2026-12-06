"use client";

import { useEffect, useRef, useState } from "react";

// A replay of how the Ops Assistant handles one ticket.
// All data here is made up, and the steps are deliberately generic.
const steps = [
  { label: "Extracting details", result: "Rp1.250.000 · 3 Dec · Invoice INV-0042" },
  { label: "Checking internal records", result: "Payment found, amount matches" },
  { label: "Preparing findings", result: "Paid in full. Safe to mark as paid." },
];

type Decision = "approved" | "flagged" | null;

export default function OpsDemo() {
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [decision, setDecision] = useState<Decision>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = () => {
    clear();
    setDecision(null);
    setShown(0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(steps.length);
      setRunning(false);
      return;
    }
    setRunning(true);
    steps.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => {
          setShown(i + 1);
          if (i === steps.length - 1) setRunning(false);
        }, 900 * (i + 1)),
      );
    });
  };

  useEffect(() => {
    run();
    return clear;
  }, []);

  const done = shown === steps.length && !running;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_0_var(--line),0_24px_48px_-24px_rgba(0,0,0,0.18)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="font-mono text-xs text-muted"># support-escalation</p>
        <p className="rounded bg-signal px-2 py-0.5 font-mono text-[11px] font-medium text-on-signal">
          demo, made-up data
        </p>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* Incoming ticket */}
        <div className="flex gap-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-line font-mono text-xs"
          >
            CS
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">
              Support <span className="font-normal text-muted">· 10:42</span>
            </p>
            <p className="mt-0.5 text-[15px] leading-snug">
              Customer says they paid invoice INV-0042 yesterday but it still
              shows unpaid. Transfer screenshot attached.
            </p>
          </div>
        </div>

        {/* Agent reply */}
        <div className="flex gap-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-ink font-mono text-xs text-bg"
          >
            AI
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">
              Ops Assistant{" "}
              <span className="font-normal text-muted">· in thread</span>
            </p>
            <ol className="mt-2 space-y-2" aria-live="polite">
              {steps.map((s, i) => {
                const isDone = i < shown;
                const isNow = running && i === shown;
                if (!isDone && !isNow) return null;
                return (
                  <li key={s.label} className="step-in text-[15px] leading-snug">
                    <span className="flex items-center gap-2 font-mono text-xs text-muted">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-1.5 w-1.5 rounded-full ${
                          isDone ? "bg-ink" : "working-dot bg-signal"
                        }`}
                      />
                      {s.label}
                      {isNow && "…"}
                    </span>
                    {isDone && <span className="mt-0.5 block">{s.result}</span>}
                  </li>
                );
              })}
            </ol>

            {done && (
              <div className="step-in mt-4 rounded-lg border-2 border-signal p-3">
                <p className="text-sm font-semibold">Your call</p>
                {decision === null ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setDecision("approved")}
                      className="min-h-11 rounded-md bg-ink px-4 text-sm font-medium text-bg hover:opacity-85 active:opacity-70"
                    >
                      Mark as paid
                    </button>
                    <button
                      type="button"
                      onClick={() => setDecision("flagged")}
                      className="min-h-11 rounded-md border border-line px-4 text-sm font-medium hover:border-ink active:opacity-70"
                    >
                      Flag for review
                    </button>
                  </div>
                ) : (
                  <p className="mt-1 text-[15px]" role="status">
                    {decision === "approved"
                      ? "Marked as paid by you. The agent never does this on its own."
                      : "Flagged. A teammate will look at it."}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2">
        <p className="text-xs text-muted">
          The agent prepares. A person decides.
        </p>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="min-h-11 px-2 text-sm font-medium underline underline-offset-4 hover:text-accent disabled:text-muted disabled:no-underline"
        >
          {running ? "Running" : "Replay"}
        </button>
      </div>
    </div>
  );
}
