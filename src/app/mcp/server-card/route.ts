import { DISCOVERY_HEADERS, SERVER_CARD } from "@/lib/mcp";

export const dynamic = "force-static";

export function GET() {
  return Response.json(SERVER_CARD, {
    headers: { ...DISCOVERY_HEADERS, "Content-Type": "application/mcp-server-card+json" },
  });
}
