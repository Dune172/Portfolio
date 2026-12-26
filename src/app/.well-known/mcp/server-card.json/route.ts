import { DISCOVERY_HEADERS, MCP_SERVER, MCP_URL, SERVER_CARD } from "@/lib/mcp";

export const dynamic = "force-static";

/**
 * The address and fields from the earlier draft (SEP-1649), which many readiness
 * checkers and clients still look for. The final spec moved the card to
 * /mcp/server-card and dropped the last three fields.
 */
export function GET() {
  const card = {
    ...SERVER_CARD,
    serverInfo: { name: MCP_SERVER.name, title: MCP_SERVER.title, version: MCP_SERVER.version },
    transport: { type: "streamable-http", endpoint: MCP_URL },
    capabilities: { tools: { listChanged: true } },
  };
  return Response.json(card, { headers: DISCOVERY_HEADERS });
}
