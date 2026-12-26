import { markdownPath } from "@/content/pages";
import { SITE } from "@/lib/constants";
import type { SitePage } from "@/lib/agent-tools";
import { getSitePages } from "@/lib/site-pages";

export const dynamic = "force-static";

/** https://llmstxt.org */
export function GET() {
  const pages = getSitePages();
  const section = (name: SitePage["section"]) =>
    pages
      .filter((p) => p.section === name)
      .map((p) => `- [${p.path === "/" ? "Home" : p.title}](${SITE.url}${markdownPath(p.path)}): ${p.description}`)
      .join("\n");

  const text = `# ${SITE.name}

> ${SITE.description}

Every page is also available as Markdown: add .md to its URL, or request it with "Accept: text/markdown". A read-only MCP server at ${SITE.url}/mcp can search and read the same pages.

## Pages

${section("page")}

## Case studies

${section("case-study")}

## Blog posts

${section("blog")}

## Optional

- [Resume (PDF)](${SITE.url}/andrew-swan-resume.pdf): Full work history
- [LinkedIn](${SITE.linkedin}): Professional profile
- [Sitemap](${SITE.url}/sitemap.xml): Every page with the date it last changed
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
