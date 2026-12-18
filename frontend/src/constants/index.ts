/**
 * Responsive viewport breakpoints in pixels
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/**
 * Standard HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

/**
 * Local storage keys used across the application
 */
export const STORAGE_KEYS = {
  THEME: "app_theme",
  AUTH_TOKEN: "auth_token",
  USER_PREFERENCES: "user_preferences",
} as const;

/**
 * Default animation transitions
 */
export const TRANSITIONS = {
  default: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
  fast: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export * from "./assets";
export * from "./routes";

export * from "@/content/LandingPanel";
export * from "@/content/LandingPanel/footer";
export * from "@/content/LandingPanel/Home/coreFeatures";
export * from "@/content/LandingPanel/Home/hero";
export * from "@/content/LandingPanel/Home/howItWorks";
export * from "@/content/LandingPanel/Home/liveDemo";
export * from "@/content/LandingPanel/Home/miniFAQ";
export * from "@/content/LandingPanel/Home/problemSolution";
export * from "@/content/LandingPanel/Home/quickValueStrip";
export * from "@/content/LandingPanel/Home/screenGallery";
export * from "@/content/LandingPanel/Home/testimonials";
export * from "@/content/LandingPanel/Features/extraFeatures";
export * from "@/content/LandingPanel/Features/featureDeepDives";
export * from "@/content/LandingPanel/Features/hero";
export * from "@/content/LandingPanel/Features/sharing";
