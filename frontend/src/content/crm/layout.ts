import { crmBrand, crmDefaultUser, crmNavigation } from "./index";

export interface CrmNavItem {
  id: string;
  label: string;
  href: string;
}

export const crmLayoutContent = {
  brandName: crmBrand.name,
  workspaceLabel: crmBrand.workspace,
  signOutLabel: "Sign out",
  user: crmDefaultUser,
  navItems: crmNavigation as readonly CrmNavItem[],
} as const;
