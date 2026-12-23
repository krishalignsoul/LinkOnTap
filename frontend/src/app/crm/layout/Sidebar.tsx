"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import {
  brandHref,
  crmNavigationConfig as crmNavigation,
  signOutLink,
  type CrmNavItem,
} from "@/config/crm/navigation.config";
import { crmLayoutContent } from "@/content/crm/layout";

function matchesPath(item: CrmNavItem, pathname: string) {
  return (
    item.href.split("#")[0] === pathname ||
    item.children?.some((link) => link.href.split("#")[0] === pathname)
  );
}

export interface CrmSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: CrmSidebarProps) {
  const pathname = usePathname();
  const [openGroup, setOpenGroup] = useState(() =>
    crmNavigation.find((item) => item.children && matchesPath(item, pathname))?.id
  );
  const { brandName, user } = crmLayoutContent;
  const SignOutIcon = signOutLink.icon;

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
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col justify-between border-r border-navy/10 bg-navy p-5 text-paper transition-transform duration-200 lg:sticky lg:top-0 lg:h-svh lg:shrink-0 lg:translate-x-0 overflow-y-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-6">
            <Link
              href={brandHref}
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
              <span className="font-[family-name:var(--font-heading)] text-navbar-brand font-bold tracking-[-0.03em]">
                {brandName}
              </span>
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
            {crmNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = matchesPath(item, pathname);
              const itemClass = `flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-navbar-text transition-colors ${
                isActive
                  ? "bg-white/12 font-semibold text-white"
                  : "font-medium text-paper/80 hover:bg-white/8 hover:text-white"
              }`;

              if (item.children) {
                const expanded = openGroup === item.id;
                const groupId = `crm-${item.id}-sections`;

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={groupId}
                      onClick={() => setOpenGroup(expanded ? undefined : item.id)}
                      className={`${itemClass} cursor-pointer`}
                    >
                      <Icon size={18} aria-hidden="true" />
                      {item.label}
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`ml-auto transition-transform ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                    <ul
                      id={groupId}
                      hidden={!expanded}
                      className="mt-1 ml-5 border-l border-white/15 pl-2"
                    >
                      {item.children.map(({ id, href, label, icon: ChildIcon }) => (
                        <li key={id}>
                          <Link
                            href={href}
                            onClick={onClose}
                            aria-current={pathname === href ? "page" : undefined}
                            className="flex items-center gap-2 rounded-lg px-2 py-2 text-navbar-text text-paper/80 hover:bg-white/8 hover:text-white aria-[current=page]:bg-white/12 aria-[current=page]:text-white"
                          >
                            <ChildIcon size={14} className="shrink-0" aria-hidden="true" />
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={itemClass}
                >
                  <Icon size={18} aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-white/10 pt-4">
          <div className="flex items-center gap-3 px-2 pb-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky/30 text-caption font-bold text-white">
              {user.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-body font-semibold text-white">
                {user.name}
              </p>
              <p className="truncate text-caption text-paper/70">{user.email}</p>
            </div>
          </div>
          <Link
            href={signOutLink.href}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-body font-medium text-paper/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            <SignOutIcon size={16} aria-hidden="true" />
            {signOutLink.label}
          </Link>
        </div>
      </aside>
    </>
  );
}
