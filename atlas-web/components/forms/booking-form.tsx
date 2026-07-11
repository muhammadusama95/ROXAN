"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, Loader2 } from "lucide-react";
import { leadSchema, roleOptions, type LeadInput } from "@/lib/validation";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * BookingForm — the conversion event. 4 fields, blameless inline errors,
 * preserves input on error, explicit success state. Analytics on start/submit.
 */
export function BookingForm() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const startedRef = React.useRef(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: "onBlur",
  });

  function onFirstInteraction() {
    if (!startedRef.current) {
      startedRef.current = true;
      track("book_call_started", { source: "book-page" });
    }
  }

  async function onSubmit(data: LeadInput) {
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("submit_failed");
      track("book_call_submitted", { role: data.role });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    const name = getValues("name")?.split(" ")[0];
    const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
    return (
      <div className="rounded-lg border border-line-subtle bg-surface-raised p-6 md:p-8" role="status">
        <div className="text-center">
          <CalendarCheck className="mx-auto size-10 text-success" aria-hidden />
          <h2 className="mt-4 text-heading-3 font-semibold text-ink">
            Got it{name ? `, ${name}` : ""} — one last step: pick a time.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-body-md text-ink-secondary">
            Choose whatever works for you below. To make the 30 minutes count, bring one
            high-volume workflow and a rough sense of what it costs to run today.
          </p>
        </div>

        {bookingUrl ? (
          <iframe
            src={bookingUrl}
            title="Choose a time for your discovery call"
            className="mt-6 h-[560px] w-full rounded-md border border-line-subtle"
            loading="lazy"
          />
        ) : (
          <p className="mt-6 rounded-md border border-line-subtle bg-surface-subtle p-4 text-center text-body-sm text-ink-secondary">
            We&apos;ve got your details and will email you a scheduling link within one business
            hour. Prefer to grab a slot now? Email{" "}
            <a className="text-ink-link underline" href="mailto:hello@atlas.com?subject=Discovery%20call">
              hello@atlas.com
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={onFirstInteraction}
      className="flex flex-col gap-5"
      noValidate
      aria-describedby={status === "error" ? "form-error" : undefined}
    >
      {/* Honeypot — visually hidden, off-screen, not tab-focusable. */}
      <div aria-hidden className="absolute left-[-9999px] top-[-9999px]" tabIndex={-1}>
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <Field id="name" label="Full name" error={errors.name?.message} required>
        {(aria) => <Input {...aria} autoComplete="name" {...register("name")} />}
      </Field>

      <Field
        id="email"
        label="Work email"
        helper="Use your work email so we can prepare for the right company."
        error={errors.email?.message}
        required
      >
        {(aria) => (
          <Input {...aria} type="email" inputMode="email" autoComplete="email" {...register("email")} />
        )}
      </Field>

      <Field id="company" label="Company" error={errors.company?.message} required>
        {(aria) => <Input {...aria} autoComplete="organization" {...register("company")} />}
      </Field>

      <Field
        id="role"
        label="Your role"
        helper="This helps us bring the right person from our side."
        error={errors.role?.message}
        required
      >
        {(aria) => (
          <select
            {...aria}
            defaultValue=""
            {...register("role")}
            className={cn(
              "h-11 w-full rounded-sm border border-line bg-surface px-3.5 text-body-md text-ink",
              "focus-visible:border-action focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
              "aria-[invalid=true]:border-danger"
            )}
          >
            <option value="" disabled>
              Select your role
            </option>
            {roleOptions.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      {status === "error" && (
        <p id="form-error" role="alert" className="text-body-sm font-medium text-danger">
          Something went wrong on our end — not yours. Try again, or email{" "}
          <a className="underline" href="mailto:hello@atlas.com">
            hello@atlas.com
          </a>{" "}
          and we&apos;ll set it up manually.
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden /> Booking…
          </>
        ) : (
          "Confirm my call"
        )}
      </Button>

      <p className="text-caption text-ink-muted">
        We&apos;ll only use this to prepare for and confirm your call. No newsletter, no sales
        blast.
      </p>
    </form>
  );
}
