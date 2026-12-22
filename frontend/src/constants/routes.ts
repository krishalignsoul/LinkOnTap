export const LANDING_ROUTES = {
  home: "/",
  features: "/LandingPanel/features",
  nfcCard: "/LandingPanel/nfc-card",
  digitalCards: "/LandingPanel/digital-cards",
  cardScanner: "/LandingPanel/card-scanner",
  useCases: "/LandingPanel/use-cases",
  about: "/LandingPanel/about-us",
  support: "/LandingPanel/support",
  contact: "/LandingPanel/contact-us",
  liveDemo: "/#live-demo",
  homeUseCases: "/#use-cases",
  homeSupport: "/#support",
  download: "#download",
} as const;

export const CRM_ROUTES = {
  root: "/crm",
  login: "/crm/login",
  verifyOtp: "/crm/verify-otp",
  dashboard: "/crm/dashboard",
  home: "/crm/home",
} as const;

/** Backwards-compatible alias for existing LandingPanel imports. */
export const ROUTES = LANDING_ROUTES;
