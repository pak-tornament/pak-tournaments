import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const base =
      "relative inline-flex items-center justify-center font-display font-semibold tracking-wide rounded-lg transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-50 disabled:cursor-not-allowed select-none";

    const variants = {
      primary:
        "border-glow bg-primary/10 text-primary hover:bg-primary/20 hover:glow-cyan-lg active:scale-95",
      secondary:
        "border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary hover:bg-secondary active:scale-95",
      ghost: "bg-transparent text-primary hover:bg-primary/10 active:scale-95",
      danger:
        "border border-destructive/60 bg-destructive/10 text-destructive hover:bg-destructive/20 active:scale-95",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-10 px-5 text-sm gap-2",
      lg: "h-12 px-7 text-base gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
            <span>Loading…</span>
          </span>
        ) : (
          children
        )}
      </button>
    );
  },
);

NeonButton.displayName = "NeonButton";
