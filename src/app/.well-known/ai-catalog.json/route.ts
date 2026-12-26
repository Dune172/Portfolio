import { DISCOVERY_HEADERS, MCP_URL } from "@/lib/mcp";

export const dynamic = "force-static";

/** How the final server card spec (SEP-2127) has clients find a site's MCP servers. */
export function GET() {
  const catalog = {
    specVersion: "1.0",
    entries: [
      {
        identifier: "urn:air:andrewmswan.com:mcp:portfolio",
        type: "application/mcp-server-card+json",
        url: `${MCP_URL}/server-card`,
      },
    ],
  };
  return Response.json(catalog, {
    headers: { ...DISCOVERY_HEADERS, "Content-Type": "application/ai-catalog+json" },
  });
}
