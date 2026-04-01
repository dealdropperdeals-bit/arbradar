import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  leading?: ReactNode;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  leading,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        size === "md" ? "h-11 px-5 text-sm" : "h-9 px-4 text-xs uppercase tracking-[0.24em]",
        variant === "primary" &&
          "border-transparent bg-[var(--accent)] text-slate-950 hover:bg-[var(--accent-strong)]",
        variant === "secondary" &&
          "border-white/12 bg-white/6 text-white hover:bg-white/10",
        variant === "ghost" &&
          "border-transparent bg-transparent text-[var(--muted)] hover:bg-white/6 hover:text-white",
        variant === "danger" &&
          "border-transparent bg-[var(--danger)] text-slate-950 hover:brightness-110",
        className,
      )}
      {...props}
    >
      {leading}
      {children}
    </button>
  );
}
