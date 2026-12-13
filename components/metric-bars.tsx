"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export type MetricBar = {
  label: string;
  value: number;
  display: string;
  note?: string;
  tone?: "accent" | "positive" | "muted";
};

export function MetricBars({
  bars,
  max = 1,
  title,
}: {
  bars: MetricBar[];
  max?: number;
  title?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="metric-bars">
      {title ? <p className="metric-bars-title">{title}</p> : null}
      {bars.map((bar, index) => {
        const percent = Math.max(0, Math.min(100, (bar.value / max) * 100));
        const animation = reduceMotion
          ? { initial: false as const, animate: { width: `${percent}%` } }
          : {
              initial: { width: 0 },
              whileInView: { width: `${percent}%` },
              viewport: { once: true, amount: 0.6 },
            };

        return (
          <div className="metric-bar" key={bar.label}>
            <div className="metric-bar-head">
              <span>{bar.label}</span>
              <span className="metric-bar-value">{bar.display}</span>
            </div>
            <div className="metric-bar-track" aria-hidden="true">
              <motion.div
                className={cn(
                  "metric-bar-fill",
                  bar.tone === "positive" && "is-positive",
                  bar.tone === "muted" && "is-muted",
                )}
                transition={{
                  duration: reduceMotion ? 0 : 0.72,
                  delay: reduceMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                {...animation}
              />
            </div>
            {bar.note ? <p className="metric-bar-note">{bar.note}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
