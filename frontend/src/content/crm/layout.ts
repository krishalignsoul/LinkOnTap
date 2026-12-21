import { crmBrand, crmDefaultUser } from "./index";

export const crmLayoutContent = {
  brandName: crmBrand.name,
  workspaceLabel: crmBrand.workspace,
  user: crmDefaultUser,
} as const;
