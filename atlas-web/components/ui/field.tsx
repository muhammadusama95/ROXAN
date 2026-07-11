import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

/**
 * Field — composes label + control + helper/error with correct wiring
 * (aria-describedby, aria-invalid). Keeps forms accessible by construction.
 */
interface FieldProps {
  id: string;
  label: string;
  helper?: string;
  error?: string;
  required?: boolean;
  children: (aria: {
    id: string;
    "aria-describedby": string | undefined;
    "aria-invalid": boolean;
    "aria-required": boolean;
  }) => React.ReactNode;
}

export function Field({ id, label, helper, error, required, children }: FieldProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label}
        {required && <span className="ml-1 text-ink-muted">(required)</span>}
      </Label>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": Boolean(error),
        "aria-required": Boolean(required),
      })}
      {helper && !error && (
        <p id={helperId} className="text-caption text-ink-muted">
          {helper}
        </p>
      )}
      {error && (
        <p id={errorId} className={cn("text-caption font-medium text-danger")} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
