import { getSitePages } from "@/lib/site-pages";

// Reached through the rewrites in next.config.ts: /about.md, or /about with
// "Accept: text/markdown". The home page is /md/index.
export const dynamic = "force-static";
export const dynamicParams = false;

const segments = (path: string) => (path === "/" ? ["index"] : path.slice(1).split("/"));

export function generateStaticParams() {
  return getSitePages().map((p) => ({ path: segments(p.path) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const wanted = (await params).path.join("/");
  const page = getSitePages().find((p) => segments(p.path).join("/") === wanted);
  if (!page) return new Response("Not found\n", { status: 404 });
  return new Response(page.markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      // A cache that ignores Vary must never hand this to a browser at the page's own URL.
      "Cache-Control": "private, no-cache",
      // The HTML page is the one to index.
      "X-Robots-Tag": "noindex",
    },
  });
}
