import { Button } from "@/components/shared/button";

type EmptyStateProps = {
  title: string;
  description: string;
  cta: string;
  onClick: () => void;
};

export function EmptyState({
  title,
  description,
  cta,
  onClick,
}: EmptyStateProps) {
  return (
    <div className="surface flex flex-col items-start gap-4 rounded-[28px] p-8">
      <div className="h-14 w-14 rounded-2xl bg-[rgba(124,242,199,0.12)]" />
      <div>
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">{description}</p>
      </div>
      <Button onClick={onClick}>{cta}</Button>
    </div>
  );
}
