import { cn } from "@/lib/utils";

type ScorePillProps = {
  label: string;
  value: number;
  invert?: boolean;
};

export function ScorePill({ label, value, invert = false }: ScorePillProps) {
  const tone = invert
    ? value >= 70
      ? "text-[var(--danger)] bg-[rgba(255,138,115,0.16)]"
      : value >= 45
        ? "text-[var(--warning)] bg-[rgba(246,211,123,0.16)]"
        : "text-[var(--success)] bg-[rgba(136,240,185,0.16)]"
    : value >= 75
      ? "text-[var(--success)] bg-[rgba(136,240,185,0.16)]"
      : value >= 55
        ? "text-[var(--warning)] bg-[rgba(246,211,123,0.16)]"
        : "text-[var(--danger)] bg-[rgba(255,138,115,0.16)]";

  return (
    <div className={cn("rounded-2xl px-3 py-2 text-center", tone)}>
      <p className="text-[10px] uppercase tracking-[0.24em]">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}
