import { ROUTES } from "@/constants/routes";

export const featuresPath = ROUTES.features;

export const navigation = [
  ["Features", ROUTES.features],
  ["NFC Card", ROUTES.nfcCard],
  ["Use Cases", ROUTES.useCases],
  ["About", ROUTES.about],
  ["Support", ROUTES.support],
  ["Contact", ROUTES.contact],
] as const;

export const stores = {
  ios: process.env.NEXT_PUBLIC_APP_STORE_URL,
  android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
};
