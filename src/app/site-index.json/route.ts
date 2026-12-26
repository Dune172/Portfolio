import { getSitePages } from "@/lib/site-pages";

export const dynamic = "force-static";

/** Every page as Markdown in one file, fetched by the WebMCP tools when an agent first uses one. */
export function GET() {
  return Response.json(getSitePages(), { headers: { "X-Robots-Tag": "noindex" } });
}
