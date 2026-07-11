import * as React from "react";
import { cn } from "@/lib/utils";

/** Input — 16px min text (prevents iOS zoom), token-driven states. */
const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-sm border border-line bg-surface px-3.5 py-3 text-body-md text-ink",
          "placeholder:text-ink-muted transition-colors",
          "hover:border-line-strong",
          "focus-visible:border-action focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
          "disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-muted",
          "aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
