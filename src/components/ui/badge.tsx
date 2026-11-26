import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        accent:
          "border-[var(--accent-soft-border)] bg-accent-soft text-accent-soft-foreground",
        secondary:
          "border-transparent bg-primary-soft text-primary-soft-foreground",
        outline: "border-border bg-card text-muted-foreground",
        hebrew:
          "border-emerald-300 bg-emerald-50 text-emerald-900",
        danger:
          "border-rose-300 bg-rose-50 text-rose-900",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
