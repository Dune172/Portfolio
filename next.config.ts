import type { NextConfig } from "next";

/** Case studies removed in the December 2026 trim; send old links to the list. */
const REMOVED_CASE_STUDIES = [
  "wcag-accessibility-at-scale",
  "xapi-learning-analytics",
  "enterprise-lms-administration",
];

/**
 * Pages with a Markdown version (src/lib/site-pages.ts), as Next.js path patterns.
 * Each is served at <page>.md, and at the page's own URL to a client that asks
 * for text/markdown.
 */
const MARKDOWN_PAGES = [
  "/:page(about|approach|experience|projects|blog|contact|terms)",
  "/:section(experience|blog)/:slug([a-z0-9-]+)",
];
const WANTS_MARKDOWN = [
  { type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" },
];

/** RFC 8288 links from a page to what an agent can read instead of its HTML. */
const agentLinks = (markdown: string) =>
  [
    `<${markdown}>; rel="alternate"; type="text/markdown"`,
    `</llms.txt>; rel="describedby"; type="text/plain"`,
    `</mcp/server-card>; rel="service-desc"; type="application/mcp-server-card+json"`,
  ].join(", ");

const pageHeaders = (source: string, markdown: string) => ({
  source,
  headers: [{ key: "Link", value: agentLinks(markdown) }],
});

const nextConfig: NextConfig = {
  // Fixed into the code at build time, so it stays the build's date while the server runs.
  env: { SITE_BUILT_AT: new Date().toISOString() },
  async redirects() {
    return REMOVED_CASE_STUDIES.map((slug) => ({
      source: `/experience/${slug}`,
      destination: "/experience",
      permanent: true,
    }));
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: WANTS_MARKDOWN, destination: "/md/index" },
        { source: "/index.md", destination: "/md/index" },
        ...MARKDOWN_PAGES.flatMap((source) => {
          const destination = `/md${source.replace(/\([^)]*\)/g, "")}`;
          return [
            { source, has: WANTS_MARKDOWN, destination },
            { source: `${source}.md`, destination },
          ];
        }),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      pageHeaders("/", "/index.md"),
      ...MARKDOWN_PAGES.map((source) =>
        pageHeaders(source, `${source.replace(/\([^)]*\)/g, "")}.md`),
      ),
    ];
  },
};

export default nextConfig;
