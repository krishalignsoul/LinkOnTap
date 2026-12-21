import { CRM_ROUTES } from "@/constants/routes";

export const crmBrand = {
  name: "LinkOnTap",
  workspace: "CRM",
} as const;

export const crmNavigation = [
  {
    id: "overview",
    label: "Overview",
    href: CRM_ROUTES.dashboard,
  },
  {
    id: "home",
    label: "Home",
    href: CRM_ROUTES.home,
  },
] as const;

export const crmDefaultUser = {
  name: "Admin User",
  email: "admin@linkontap.com",
  initials: "AU",
} as const;
