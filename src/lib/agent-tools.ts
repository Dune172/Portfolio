import { SITE } from "@/lib/constants";

/**
 * The read-only tools this site offers to AI agents. The MCP server (/mcp) and
 * the in-browser WebMCP tools both use these, so they can't drift apart.
 */

export interface SitePage {
  /** Site path, such as /blog/some-post. */
  path: string;
  title: string;
  description: string;
  section: "page" | "case-study" | "blog";
  markdown: string;
}

export interface AgentTool {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  run: (pages: SitePage[], input: Record<string, unknown>) => Record<string, unknown>;
}

const SECTIONS: SitePage["section"][] = ["page", "case-study", "blog"];
const MAX_RESULTS = 10;

const text = { type: "string" };
const PAGE_SUMMARY = {
  type: "object",
  properties: { path: text, url: text, title: text, description: text, section: text },
  required: ["path", "url", "title", "description", "section"],
};

const summary = ({ path, title, description, section }: SitePage) => ({
  path,
  url: SITE.url + path,
  title,
  description,
  section,
});

const count = (haystack: string, word: string) => haystack.split(word).length - 1;

/** Title matches count most, then the description, then the body. */
function search(pages: SitePage[], query: string) {
  const words = [...new Set(query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])];
  return pages
    .map((page) => {
      const body = page.markdown.toLowerCase();
      let score = 0;
      for (const word of words) {
        if (page.title.toLowerCase().includes(word)) score += 10;
        if (page.description.toLowerCase().includes(word)) score += 5;
        score += Math.min(count(body, word), 5);
      }
      const lines = page.markdown.split("\n").filter((l) => l && !l.startsWith("#"));
      const excerpt =
        lines.find((l) => words.some((w) => l.toLowerCase().includes(w))) ?? page.description;
      return { page, score, excerpt: excerpt.length > 300 ? `${excerpt.slice(0, 299)}…` : excerpt };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

/** "/about/", "about.md" or a full URL on this site, as "/about". */
function normalizePath(input: string): string {
  const path = input
    .trim()
    .replace(/^https?:\/\/(www\.)?andrewmswan\.com/i, "")
    .replace(/[?#].*$/, "")
    .replace(/\.md$/, "")
    .replace(/^\/+|\/+$/g, "");
  return path === "" || path === "index" ? "/" : `/${path}`;
}

export const AGENT_TOOLS: AgentTool[] = [
  {
    name: "search_site",
    title: "Search the site",
    description:
      "Search Andrew Swan's portfolio (case studies, blog posts, projects, experience and skills) by keyword. Returns the best matches with an excerpt; use read_page for the full text.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 1, maxLength: 200, description: "Keywords, such as 'Rise 360 automation'." },
        limit: { type: "integer", minimum: 1, maximum: MAX_RESULTS, description: "How many results to return. Default 5." },
      },
      required: ["query"],
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      properties: {
        results: {
          type: "array",
          items: {
            ...PAGE_SUMMARY,
            properties: { ...PAGE_SUMMARY.properties, excerpt: text },
            required: [...PAGE_SUMMARY.required, "excerpt"],
          },
        },
      },
      required: ["results"],
    },
    run(pages, { query, limit }) {
      if (typeof query !== "string" || !query.trim()) throw new Error("query must be a non-empty string.");
      const max = typeof limit === "number" ? Math.min(Math.max(Math.trunc(limit), 1), MAX_RESULTS) : 5;
      const results = search(pages, query.slice(0, 200)).slice(0, max);
      return { results: results.map(({ page, excerpt }) => ({ ...summary(page), excerpt })) };
    },
  },
  {
    name: "list_pages",
    title: "List pages",
    description:
      "List every page on Andrew Swan's site with its title and description. Optionally only the main pages, the case studies or the blog posts (newest first).",
    inputSchema: {
      type: "object",
      properties: {
        section: { type: "string", enum: SECTIONS, description: "Only list this section." },
      },
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      properties: { pages: { type: "array", items: PAGE_SUMMARY } },
      required: ["pages"],
    },
    run(pages, { section }) {
      if (section !== undefined && !SECTIONS.includes(section as SitePage["section"])) {
        throw new Error(`section must be one of: ${SECTIONS.join(", ")}.`);
      }
      return { pages: pages.filter((p) => !section || p.section === section).map(summary) };
    },
  },
  {
    name: "read_page",
    title: "Read a page",
    description:
      "Read one page of Andrew Swan's site in full as Markdown. Take the path from search_site or list_pages.",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", minLength: 1, maxLength: 300, description: "The page's path, such as '/about'." },
      },
      required: ["path"],
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      properties: { ...PAGE_SUMMARY.properties, markdown: text },
      required: [...PAGE_SUMMARY.required, "markdown"],
    },
    run(pages, { path }) {
      if (typeof path !== "string") throw new Error("path must be a string.");
      const wanted = normalizePath(path);
      const page = pages.find((p) => p.path === wanted);
      if (!page) throw new Error(`There is no page at ${wanted}. Use list_pages to see every path.`);
      return { ...summary(page), markdown: page.markdown };
    },
  },
];
