"use client";

import { Check } from "lucide-react";
import { useState, type CSSProperties } from "react";
import type { Dictionary } from "@/content/ui";
import { cx } from "@/components/ui";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** One message travelling through a system: it arrives, is understood, answered and recorded. */
export function HeroFlow({ flow }: { flow: Dictionary["flow"] }) {
  const [active, setActive] = useState(0);
  const scenario = flow.scenarios[active];

  return (
    <figure>
      <div role="group" aria-label={flow.label} className="mb-6 flex flex-wrap gap-2">
        {flow.scenarios.map((item, index) => (
          <button
            key={item.tab}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cx(
              "min-h-11 rounded-lg border px-4 text-[0.95rem] font-medium transition-colors",
              index === active ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-muted hover:text-fg",
            )}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {/* The key restarts the sequence whenever another scenario is picked. */}
      <div key={active} aria-live="polite" className="relative min-h-[28.5rem] sm:min-h-[27rem]">
        <span aria-hidden className="flow-line absolute top-4 bottom-16 left-[0.6875rem] w-0.5 bg-accent" />

        <div className="flow-step relative pl-10" style={order(0)}>
          <Node />
          <p className="text-sm text-muted">{scenario.source}</p>
          <p className="mt-2 w-fit max-w-[24rem] rounded-2xl rounded-tl-sm bg-raised px-4 py-3">{scenario.incoming}</p>
        </div>

        <ul className="mt-6 space-y-3">
          {scenario.steps.map((step, i) => (
            <li key={step} className="flow-step relative pl-10 text-[0.95rem] text-muted" style={order(i + 1)}>
              <Node small />
              {step}
            </li>
          ))}
        </ul>

        <div className="flow-step relative mt-6 pl-10" style={order(3)}>
          <Node />
          <p className="w-fit max-w-[24rem] rounded-2xl rounded-tl-sm bg-accent px-4 py-3 font-medium text-on-accent">
            {scenario.reply}
          </p>
        </div>

        <div className="flow-step relative mt-6 pl-10" style={order(4)}>
          {/* Ends the line at the last step. */}
          <span aria-hidden className="absolute top-8 -bottom-20 left-0 w-6 bg-bg" />
          <span
            aria-hidden
            className="absolute top-4 left-0 flex size-6 items-center justify-center rounded-full bg-accent text-on-accent"
          >
            <Check size={14} strokeWidth={3} />
          </span>
          <div className="max-w-[28rem] rounded-xl border border-line bg-panel p-5">
            <p className="heading">{scenario.result.title}</p>
            <dl className="mt-3 space-y-1.5 text-[0.95rem]">
              {scenario.result.rows.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-6">
                  <dt className="text-muted">{term}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 pl-10 text-sm text-muted">{flow.note}</figcaption>
    </figure>
  );
}

function Node({ small }: { small?: boolean }) {
  return (
    <span
      aria-hidden
      className={cx(
        "absolute rounded-full border-2 border-accent bg-bg",
        small ? "top-1.5 left-[0.375rem] size-3" : "top-1 left-1 size-4",
      )}
    />
  );
}
