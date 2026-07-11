/**
 * Analytics-ready, provider-agnostic event layer.
 *
 * Components call `track("cta_click", {...})`. This module fans out to whatever
 * provider NEXT_PUBLIC_ANALYTICS_PROVIDER selects. Swapping GA4 ↔ PostHog ↔
 * Segment never touches a component. All events are typed to prevent drift.
 */

export type AnalyticsEvent =
  | { name: "cta_click"; props: { location: string; label: string } }
  | { name: "book_call_started"; props: { source?: string } }
  | { name: "book_call_submitted"; props: { role?: string } }
  | { name: "roi_estimator_completed"; props: { workflow: string; annualSavings: number } }
  | { name: "case_study_opened"; props: { vertical: string } }
  | { name: "trust_packet_downloaded"; props: Record<string, never> }
  | { name: "section_viewed"; props: { section: string } };

type EventName = AnalyticsEvent["name"];
type PropsFor<N extends EventName> = Extract<AnalyticsEvent, { name: N }>["props"];

const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? "none";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    posthog?: { capture: (event: string, props?: Record<string, unknown>) => void };
    analytics?: { track: (event: string, props?: Record<string, unknown>) => void };
  }
}

export function track<N extends EventName>(name: N, props: PropsFor<N>): void {
  if (typeof window === "undefined") return;
  try {
    switch (provider) {
      case "ga4":
        window.gtag?.("event", name, props);
        break;
      case "posthog":
        window.posthog?.capture(name, props as Record<string, unknown>);
        break;
      case "segment":
        window.analytics?.track(name, props as Record<string, unknown>);
        break;
      default:
        if (process.env.NODE_ENV === "development") {
          // eslint-disable-next-line no-console
          console.debug(`[analytics] ${name}`, props);
        }
    }
  } catch {
    /* analytics must never break the UI */
  }
}
