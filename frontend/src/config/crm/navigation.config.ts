import { LayoutDashboard, LogOut, type LucideIcon } from "lucide-react";
import { CRM_ROUTES } from "@/constants/routes";
import { crmHomeNavigation } from "@/content/crm/Sidebar/Home/home";

export interface NavLink {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface CrmNavItem extends NavLink {
  children?: readonly NavLink[];
}

export const brandHref = CRM_ROUTES.dashboard;

export const crmNavigationConfig: readonly CrmNavItem[] = [
  {
    id: "overview",
    label: "Overview",
    href: CRM_ROUTES.dashboard,
    icon: LayoutDashboard,
  },
  crmHomeNavigation,
];

export const signOutLink = {
  label: "Sign out",
  href: CRM_ROUTES.login,
  icon: LogOut,
} as const;
