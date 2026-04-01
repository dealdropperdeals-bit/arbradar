import type { ReactNode } from "react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";

type DashboardShellProps = {
  title: string;
  subtitle: string;
  supportEmail: string;
  onUpgradeClick: () => void;
  children: ReactNode;
};

export function DashboardShell({
  title,
  subtitle,
  supportEmail,
  onUpgradeClick,
  children,
}: DashboardShellProps) {
  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">
        <header className="surface rounded-[30px] px-6 py-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="accent">Scanner workspace</Badge>
                <Badge tone="neutral">Support: {supportEmail}</Badge>
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                {title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--muted)]">
                {subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" onClick={onUpgradeClick}>
                View beta pricing
              </Button>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm text-[var(--muted)] transition hover:bg-white/6 hover:text-white"
              >
                Product site
              </Link>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
