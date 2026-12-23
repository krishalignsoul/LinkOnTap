import type { NextConfig } from "next";
import { CRM_ROUTES } from "./src/constants/routes";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: CRM_ROUTES.login,
        destination: `${CRM_ROUTES.root}?auth=login`,
      },
      {
        source: CRM_ROUTES.verifyOtp,
        destination: `${CRM_ROUTES.root}?auth=verify-otp`,
      },
      {
        source: "/crm/home/:section",
        destination: "/crm/home?section=:section",
      },
    ];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
