import { CRM_ROUTES } from "@/constants/routes";

export const crmNavigationConfig = [
  {
    id: "overview",
    label: "Overview",
    href: CRM_ROUTES.dashboard,
  },
] as const;
