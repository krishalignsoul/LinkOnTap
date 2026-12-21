import { CRM_ROUTES } from "@/constants/routes";

export const crmNavigationConfig = [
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
