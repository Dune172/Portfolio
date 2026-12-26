import { SUPPORTED_PROTOCOL_VERSIONS } from "@modelcontextprotocol/server";
import { SITE } from "@/lib/constants";

/** Who the MCP server says it is, both when connected and in its server card. */
export const MCP_SERVER = {
  name: "com.andrewmswan/portfolio",
  title: `${SITE.name}'s portfolio`,
  version: "1.0.0",
  description: "Search and read Andrew Swan's case studies, blog posts, projects and experience.",
  websiteUrl: SITE.url,
};

export const MCP_URL = `${SITE.url}/mcp`;

/** Server Card, SEP-2127: https://github.com/modelcontextprotocol/experimental-ext-server-card */
export const SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  ...MCP_SERVER,
  icons: [{ src: `${SITE.url}/icon.png`, mimeType: "image/png" }],
  remotes: [
    {
      type: "streamable-http",
      url: MCP_URL,
      supportedProtocolVersions: ["2026-07-28", ...SUPPORTED_PROTOCOL_VERSIONS],
    },
  ],
};

/** Discovery documents are public, and browsers on other sites may read them. */
export const DISCOVERY_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET",
  "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
  "Access-Control-Expose-Headers": "ETag",
  "Cache-Control": "public, max-age=3600",
};
