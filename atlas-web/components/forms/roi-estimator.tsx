"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrencyCompact, formatNumber, cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/**
 * ROIEstimator — engagement + qualification, NOT pricing. Outputs a CONSERVATIVE
 * range with visible, adjustable assumptions. Payload is the call (copy/07).
 */
const WORKFLOWS = [
  "Claims processing",
  "Prior authorization",
  "Invoice / AP processing",
  "Customer support triage",
  "Order processing",
  "Other high-volume workflow",
] as const;

// Conservative: assume Atlas absorbs this share of routine volume, applied low.
const AUTOMATION_RATE = 0.55;
const CONSERVATISM_FLOOR = 0.7; // low end of the presented range

export function ROIEstimator() {
  const [workflow, setWorkflow] = React.useState<string>("");
  const [volume, setVolume] = React.useState<string>("");
  const [minutes, setMinutes] = React.useState<string>("");
  const [cost, setCost] = React.useState<string>("");
  const [showAssumptions, setShowAssumptions] = React.useState(false);

  const v = Number(volume) || 0;
  const m = Number(minutes) || 0;
  const c = Number(cost) || 0;
  const hasEnough = v > 0 && m > 0 && c > 0;

  const monthlyHours = (v * m) / 60;
  const reclaimedHoursMonthly = monthlyHours * AUTOMATION_RATE;
  const annualSavingsHigh = reclaimedHoursMonthly * 12 * c;
  const annualSavingsLow = annualSavingsHigh * CONSERVATISM_FLOOR;
  const lowVolume = hasEnough && annualSavingsHigh < 50000;

  const firedRef = React.useRef(false);
  React.useEffect(() => {
    if (hasEnough && !firedRef.current) {
      firedRef.current = true;
      track("roi_estimator_completed", {
        workflow: workflow || "unspecified",
        annualSavings: Math.round(annualSavingsHigh),
      });
    }
  }, [hasEnough, annualSavingsHigh, workflow]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <Field id="workflow" label="Which workflow costs you the most?" helper="Pick the one with the highest volume — that's usually where the math is clearest.">
          {(aria) => (
            <select
              {...aria}
              value={workflow}
              onChange={(e) => setWorkflow(e.target.value)}
              className={cn(
                "h-11 w-full rounded-sm border border-line bg-surface px-3.5 text-body-md text-ink",
                "focus-visible:border-action focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              )}
            >
              <option value="" disabled>
                Select a workflow
              </option>
              {WORKFLOWS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field id="volume" label="Roughly how many per month?" helper="An estimate is fine — round numbers work.">
          {(aria) => (
            <Input {...aria} type="number" min={0} inputMode="numeric" value={volume} onChange={(e) => setVolume(e.target.value)} placeholder="e.g. 5000" />
          )}
        </Field>

        <Field id="minutes" label="Minutes each takes, on average?" helper="Your best guess.">
          {(aria) => (
            <Input {...aria} type="number" min={0} inputMode="numeric" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="e.g. 11" />
          )}
        </Field>

        <Field id="cost" label="Loaded hourly cost of the team doing this work?" helper="Salary plus overhead. Use an average if the team is mixed.">
          {(aria) => (
            <Input {...aria} type="number" min={0} inputMode="numeric" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="e.g. 45" />
          )}
        </Field>
      </div>

      <div className="lg:pl-4">
        <div className="rounded-xl border border-line-subtle bg-surface-subtle p-6" aria-live="polite">
          <h2 className="text-heading-4 font-semibold text-ink">Here&apos;s a conservative estimate.</h2>

          {!hasEnough ? (
            <p className="mt-4 text-body-md text-ink-muted">
              Add a rough number to each field to see your estimate — a guess is fine.
            </p>
          ) : lowVolume ? (
            <p className="mt-4 text-body-md text-ink-secondary">
              At this volume, the savings may not justify a full deployment — and we&apos;d tell
              you that on a call rather than sell you something you don&apos;t need.
            </p>
          ) : (
            <>
              <p className="mt-4 text-body-md text-ink-secondary">
                An AI-run version of this workflow could reclaim roughly
              </p>
              <p className="tabular mt-2 text-metric-lg font-bold text-ink">
                {formatNumber(Math.round(reclaimedHoursMonthly))} <span className="text-heading-4 font-semibold text-ink-secondary">hours / month</span>
              </p>
              <p className="tabular mt-3 text-metric-lg font-bold text-success">
                {formatCurrencyCompact(annualSavingsLow)}–{formatCurrencyCompact(annualSavingsHigh)}
                <span className="ml-1 text-heading-4 font-semibold text-ink-secondary">/ year</span>
              </p>

              <button
                type="button"
                className="mt-4 text-body-sm font-medium text-ink-link hover:underline"
                aria-expanded={showAssumptions}
                onClick={() => setShowAssumptions((s) => !s)}
              >
                {showAssumptions ? "Hide the assumptions" : "Show the assumptions"}
              </button>
              {showAssumptions && (
                <p className="mt-2 text-caption text-ink-muted">
                  We assume Atlas handles ~{Math.round(AUTOMATION_RATE * 100)}% of routine volume
                  and your team keeps the exceptions, applied conservatively. The range&apos;s low
                  end applies an additional {Math.round((1 - CONSERVATISM_FLOOR) * 100)}% safety
                  margin. Your real baseline may differ — that&apos;s what the call is for.
                </p>
              )}
            </>
          )}

          <div className="mt-6 border-t border-line-subtle pt-6">
            <p className="text-body-md font-medium text-ink">
              This is the floor, not the ceiling — let&apos;s pressure-test it.
            </p>
            <Button asChild size="lg" className="mt-4 w-full sm:w-auto">
              <Link href="/book" onClick={() => track("cta_click", { location: "roi-estimator", label: "Book a discovery call" })}>
                Book a discovery call
                <ArrowRight className="size-5" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
