export const featuresPath = "/LandingPanel/features";

export const navigation = [
  ["Features", featuresPath],
  ["Use Cases", "/LandingPanel/use-cases"],
  ["About", "/LandingPanel/about-us"],
  ["Support", "/LandingPanel/support"],
  ["Contact", "/LandingPanel/contact-us"],
] as const;

export const stores = {
  ios: process.env.NEXT_PUBLIC_APP_STORE_URL,
  android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
};
