import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button — the conversion-critical primitive. Variants mirror design/04-buttons.md.
 * Only one Primary per viewport (enforced by usage, not code). Focus ring is
 * global (globals.css) and never removed.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-action text-ink-on shadow-none hover:bg-action-hover active:bg-action-press hover:shadow-elevation-1",
        secondary:
          "border border-line-strong bg-transparent text-ink hover:bg-surface-subtle active:bg-surface-sunken",
        ghost: "bg-transparent text-ink hover:bg-surface-subtle",
        link: "text-ink-link underline-offset-4 hover:underline p-0 h-auto font-medium",
        destructive: "bg-danger text-white hover:opacity-90",
      },
      size: {
        sm: "h-9 px-4 text-body-sm [&_svg]:size-4",
        md: "h-11 px-5 text-[15px] [&_svg]:size-5",
        lg: "h-[52px] px-6 text-base [&_svg]:size-5",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
