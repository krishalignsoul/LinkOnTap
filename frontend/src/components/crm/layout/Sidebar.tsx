"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, LogOut, X } from "lucide-react";
import { CRM_ROUTES } from "@/constants/routes";
import { crmLayoutContent } from "@/content/crm/layout";

const navIcons = {
  overview: LayoutDashboard,
  home: Home,
} as const;

export interface CrmSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: CrmSidebarProps) {
  const pathname = usePathname();
  const { brandName, workspaceLabel, signOutLabel, user, navItems } =
    crmLayoutContent;

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-ink/35 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col justify-between border-r border-navy/10 bg-navy p-5 text-paper transition-transform duration-200 lg:sticky lg:top-0 lg:h-svh lg:shrink-0 lg:translate-x-0 lg:overflow-y-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-6">
            <Link
              href={CRM_ROUTES.dashboard}
              onClick={onClose}
              className="flex items-center gap-2.5 text-white"
            >
              <svg
                className="size-7 text-white"
                viewBox="0 0 36 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M13 16l-6 6a6 6 0 0 0 9 9l6-6M23 20l6-6a6 6 0 0 0-9-9l-6 6M13 23l10-10" />
              </svg>
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-[-0.03em]">
                {brandName}
              </span>
              {/* <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase">
                {workspaceLabel}
              </span> */}
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="cursor-pointer p-1 text-white/80 hover:text-white lg:hidden"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="CRM navigation" className="mt-6 space-y-1">
            {navItems.map((item) => {
              const Icon =
                navIcons[item.id as keyof typeof navIcons] ?? LayoutDashboard;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-white/12 font-semibold text-white"
                      : "font-medium text-paper/80 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center gap-3 px-2 pb-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky/30 text-xs font-bold text-white">
              {user.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {user.name}
              </p>
              <p className="truncate text-xs text-paper/70">{user.email}</p>
            </div>
          </div>
          <Link
            href={CRM_ROUTES.login}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-paper/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut size={16} aria-hidden="true" />
            {signOutLabel}
          </Link>
        </div>
      </aside>
    </>
  );
}
