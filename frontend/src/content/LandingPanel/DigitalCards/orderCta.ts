import { LANDING_ROUTES } from "@/constants/routes";

export const orderCta = {
  action: "Order NFC Card",
  href: LANDING_ROUTES.nfcCard + "#materials",
  download: "Or download the free app →",
} as const;
