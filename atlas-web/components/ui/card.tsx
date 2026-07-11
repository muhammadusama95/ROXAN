import * as React from "react";
import { cn } from "@/lib/utils";

/** Card — border-defined (not shadowed) by default (design/06-components.md). */
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-lg border border-line-subtle bg-surface-raised p-6",
        className
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-heading-4 font-semibold text-ink", className)} {...props} />;
}

function CardBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("text-body-md text-ink-secondary", className)} {...props} />;
}

export { Card, CardTitle, CardBody };
