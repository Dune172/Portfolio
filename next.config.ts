import type { NextConfig } from "next";

/** Case studies removed in the December 2026 trim; send old links to the list. */
const REMOVED_CASE_STUDIES = [
  "wcag-accessibility-at-scale",
  "xapi-learning-analytics",
  "enterprise-lms-administration",
];

const nextConfig: NextConfig = {
  async redirects() {
    return REMOVED_CASE_STUDIES.map((slug) => ({
      source: `/experience/${slug}`,
      destination: "/experience",
      permanent: true,
    }));
  },
};

export default nextConfig;
