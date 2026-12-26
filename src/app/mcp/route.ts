import { createMcpHandler, fromJsonSchema, McpServer } from "@modelcontextprotocol/server";
import { AGENT_TOOLS } from "@/lib/agent-tools";
import { MCP_SERVER } from "@/lib/mcp";
import { getSitePages } from "@/lib/site-pages";

/**
 * A public, read-only MCP server over the site's own published pages. It keeps
 * no sessions and takes no credentials, so any origin may call it.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const pages = getSitePages();

const tools = AGENT_TOOLS.map((tool) => ({
  ...tool,
  inputSchema: fromJsonSchema<Record<string, unknown>>(tool.inputSchema),
  outputSchema: fromJsonSchema<Record<string, unknown>>(tool.outputSchema),
}));

const handler = createMcpHandler(
  () => {
    const server = new McpServer(MCP_SERVER);
    for (const { name, title, description, inputSchema, outputSchema, run } of tools) {
      server.registerTool(
        name,
        {
          title,
          description,
          inputSchema,
          outputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        },
        async (input) => {
          const result = run(pages, input);
          return {
            content: [{ type: "text", text: JSON.stringify(result) }],
            structuredContent: result,
          };
        },
      );
    }
    return server;
  },
  { maxRequestBodySize: 64_000, maxSubscriptions: 16 },
);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Max-Age": "86400",
};

async function serve(request: Request) {
  const response = await handler.fetch(request);
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(CORS)) headers.set(key, value);
  return new Response(response.body, { status: response.status, headers });
}

export { serve as GET, serve as POST, serve as DELETE };

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
