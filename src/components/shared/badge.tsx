import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning" | "danger";
  className?: string;
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em]",
        tone === "neutral" && "bg-white/6 text-[var(--muted)]",
        tone === "accent" && "bg-[rgba(124,242,199,0.16)] text-[var(--accent)]",
        tone === "success" && "bg-[rgba(136,240,185,0.16)] text-[var(--success)]",
        tone === "warning" && "bg-[rgba(246,211,123,0.16)] text-[var(--warning)]",
        tone === "danger" && "bg-[rgba(255,138,115,0.16)] text-[var(--danger)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
