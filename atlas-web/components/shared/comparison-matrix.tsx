import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MatrixRow } from "@/lib/content/types";

/**
 * ComparisonMatrix — wins the comparison the buyer is already running.
 * Accessibility: a real <table> with scoped headers; every cell carries an
 * icon AND screen-reader text ("Yes"/"No"/"Partial") so meaning is never
 * conveyed by color/icon alone (design/09 + WCAG). Horizontally scrollable on
 * small screens with the row-label column pinned.
 */
function Cell({ value, emphasized }: { value: boolean | "partial"; emphasized?: boolean }) {
  const label = value === "partial" ? "Partial" : value ? "Yes" : "No";
  return (
    <td
      className={cn(
        "px-4 py-4 text-center",
        emphasized && "bg-brand-50 dark:bg-brand-950"
      )}
    >
      <span className="inline-flex items-center justify-center">
        {value === true ? (
          <Check
            className={cn("size-5", emphasized ? "text-brand-600 dark:text-brand-300" : "text-success")}
            aria-hidden
          />
        ) : value === "partial" ? (
          <span className="text-body-sm text-ink-muted" aria-hidden>
            Partial
          </span>
        ) : (
          <Minus className="size-5 text-ink-muted" aria-hidden />
        )}
        <span className="sr-only">{label}</span>
      </span>
    </td>
  );
}

export function ComparisonMatrix({ rows }: { rows: MatrixRow[] }) {
  const cols = ["Consultancy", "Point AI tools", "Build it yourself"] as const;

  return (
    <div className="overflow-x-auto" role="region" aria-label="Atlas compared to alternatives" tabIndex={0}>
      <table className="w-full min-w-[640px] border-collapse text-body-sm">
        <caption className="sr-only">
          How Atlas compares to consultancies, point AI tools, and building it yourself.
        </caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="sticky left-0 bg-surface px-4 py-3 text-left font-medium text-ink-muted">
              <span className="sr-only">Capability</span>
            </th>
            {cols.map((c) => (
              <th key={c} scope="col" className="px-4 py-3 text-center font-medium text-ink-secondary">
                {c}
              </th>
            ))}
            <th
              scope="col"
              className="rounded-t-md bg-brand-50 px-4 py-3 text-center font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300"
            >
              Atlas
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line-subtle">
              <th scope="row" className="sticky left-0 bg-surface px-4 py-4 text-left font-medium text-ink">
                {row.label}
              </th>
              <Cell value={row.consultancy} />
              <Cell value={row.pointTools} />
              <Cell value={row.buildIt} />
              <Cell value={row.atlas} emphasized />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
