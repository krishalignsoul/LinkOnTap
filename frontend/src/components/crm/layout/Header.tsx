"use client";

import { Menu } from "lucide-react";
import { crmLayoutContent } from "@/content/crm/layout";

export interface CrmHeaderProps {
  title: string;
  subtitle?: string;
  onOpenSidebar: () => void;
}

export default function Header({
  title,
  subtitle,
  onOpenSidebar,
}: CrmHeaderProps) {
  const { user } = crmLayoutContent;

  return (
    <header className="crm-header sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-navy/10 bg-white px-5 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open menu"
          className="cursor-pointer rounded-lg border border-navy/10 p-2 text-navy hover:bg-paper lg:hidden"
        >
          <Menu size={18} aria-hidden="true" />
        </button>
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-xl font-bold leading-tight tracking-[-0.025em] text-navy sm:text-2xl">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden text-xs text-ink/70 sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
        {user.initials}
      </div>
    </header>
  );
}
