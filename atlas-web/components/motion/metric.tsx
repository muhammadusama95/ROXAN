"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useInView,
  animate,
} from "framer-motion";
import { formatNumber } from "@/lib/utils";
import type { Metric as MetricType } from "@/lib/content/types";

/**
 * Metric — the highest-conversion element on the site (proof numbers).
 * Counts up once on first view to guide the eye (design/05 metric style +
 * design/07 count-up). Reduced-motion → static final value.
 */
export function Metric({ metric }: { metric: MetricType }) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const [display, setDisplay] = React.useState<string>(
    metric.countTo != null && !reduce ? `${metric.prefix ?? ""}0${metric.suffix ?? ""}` : metric.value
  );

  React.useEffect(() => {
    if (metric.countTo == null || reduce || !inView) return;
    const controls = animate(0, metric.countTo, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) =>
        setDisplay(`${metric.prefix ?? ""}${formatNumber(Math.round(v))}${metric.suffix ?? ""}`),
    });
    return () => controls.stop();
  }, [inView, metric, reduce]);

  return (
    <div>
      <span
        ref={ref}
        className="tabular block text-metric-lg font-bold text-ink"
        aria-label={`${metric.value} ${metric.label}`}
      >
        {metric.countTo != null && !reduce ? display : metric.value}
      </span>
      <span className="mt-2 block text-body-sm text-ink-secondary">{metric.label}</span>
      {metric.verified === false && (
        <span className="sr-only"> (illustrative figure, pending verification)</span>
      )}
    </div>
  );
}

export const MotionDiv = motion.div;
