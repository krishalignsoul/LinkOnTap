import { ROUTES } from "@/constants/routes";

export const featuresPath = ROUTES.features;

export const navigation = [
  ["NFC Cards", ROUTES.nfcCard],
  ["Digital Cards", `${ROUTES.features}#digital-cards`],
  ["Card Scanner", `${ROUTES.features}#card-scanner`],
  ["About", ROUTES.about],
] as const;

export const headerContent = {
  order: "Order NFC Card",
  support: "Support",
  supportLinks: [
    ["Help & FAQs", ROUTES.support],
    ["Track Order", null],
    ["Contact Us", ROUTES.contact],
  ],
  login: "Log In",
  profile: "Profile",
  profileLinks: [
    ["My Digital Card", null],
    ["My Orders", null],
    ["My Account", null],
    ["Log Out", null],
  ],
} as const;

export const stores = {
  ios: process.env.NEXT_PUBLIC_APP_STORE_URL,
  android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
};
