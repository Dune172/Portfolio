import { ABOUT } from "@/content/about";
import { APPROACH, FRAMEWORK_GROUPS } from "@/content/approach";
import type { CaseStudy } from "@/content/case-studies/types";
import { HOME_INTRO, HOME_METRICS, SIDE_PROJECTS } from "@/content/home";
import { LEADERSHIP, LEADERSHIP_INTRO } from "@/content/leadership";
import { PAGES } from "@/content/pages";
import { PROJECTS } from "@/content/projects";
import { TERMS, TERMS_UPDATED } from "@/content/terms";
import type { SitePage } from "@/lib/agent-tools";
import { formatPostDate, getAllPosts, getPostsBySlugs } from "@/lib/blog";
import { getAllCaseStudies, getFeaturedCaseStudies } from "@/lib/case-studies";
import { EDUCATION, EXPERIENCE, SITE, SKILLS } from "@/lib/constants";

/**
 * Every public page as Markdown, built from the same content the pages render.
 * Feeds the .md URLs, llms.txt, the MCP server and the in-browser WebMCP tools.
 * The Three Banners playtest is left out on purpose: it isn't indexed either.
 */

const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");
const link = (text: string, href: string) => `[${text}](${href})`;
const metrics = (items: readonly { value: string; label: string }[]) =>
  list(items.map((m) => `${m.value}: ${m.label}`));

/** Joins blocks with blank lines and makes the site's own links absolute. */
function markdown(...blocks: (string | false | undefined)[]): string {
  const text = blocks.filter(Boolean).join("\n\n");
  return text.replace(/\]\(\//g, `](${SITE.url}/`) + "\n";
}

const caseStudyLine = (cs: CaseStudy) =>
  `${link(cs.title, `/experience/${cs.slug}`)}: ${cs.cardSubtitle ?? cs.description} (${cs.heroMetric.value}: ${cs.heroMetric.label.toLowerCase()})`;

function relatedPosts(slugs: readonly string[] = []) {
  const posts = getPostsBySlugs(slugs);
  return posts.length > 0 && list(posts.map((p) => `Read: ${link(p.title, `/blog/${p.slug}`)}`));
}

function fixedPage(
  key: keyof typeof PAGES,
  heading: string,
  ...blocks: Parameters<typeof markdown>
): SitePage {
  const { path, title, description } = PAGES[key];
  return {
    path,
    title,
    description,
    section: "page",
    markdown: markdown(`# ${heading}`, ...blocks),
  };
}

function caseStudyPage(cs: CaseStudy): SitePage {
  return {
    path: `/experience/${cs.slug}`,
    title: cs.title,
    description: cs.description,
    section: "case-study",
    markdown: markdown(
      `# ${cs.title}`,
      `${cs.category} case study by ${SITE.name}. ${cs.heroMetric.value}: ${cs.heroMetric.label.toLowerCase()}.`,
      cs.description,
      "## The Problem",
      cs.challenge,
      "## What I Did",
      cs.solution,
      "## Results",
      metrics(cs.results.metrics),
      cs.results.narrative,
      ...(cs.videos ?? []).map((v) => `### Video: ${v.title}\n\n${v.description}`),
      relatedPosts(cs.relatedPosts),
    ),
  };
}

export function getSitePages(): SitePage[] {
  const posts = getAllPosts();
  const caseStudies = getAllCaseStudies();

  return [
    fixedPage(
      "home",
      PAGES.home.title,
      HOME_INTRO,
      metrics(HOME_METRICS),
      "## Selected work",
      list(getFeaturedCaseStudies().map(caseStudyLine)),
      link("All case studies and experience", "/experience"),
      "## Beyond the day job",
      list(SIDE_PROJECTS.map((p) => `${link(p.name, p.href)}: ${p.copy}`)),
      link("All projects", "/projects"),
      "## More",
      list([
        link("About", "/about"),
        link("How I design learning", "/approach"),
        link("Blog", "/blog"),
        link("Contact", "/contact"),
        link("Resume (PDF)", "/andrew-swan-resume.pdf"),
      ]),
    ),
    fixedPage(
      "about",
      `About ${SITE.name}`,
      "## What I do now",
      ...ABOUT.now,
      "## How I got here",
      ABOUT.path,
      "## How I lead",
      LEADERSHIP_INTRO,
      ...LEADERSHIP.map((l) =>
        [`### ${l.kind}`, `${l.role}, ${l.where}`, l.summary, metrics(l.metrics)].join("\n\n"),
      ),
      ABOUT.offHours,
      "## Education",
      list(EDUCATION.map((e) => `${e.degree}, ${e.school}, ${e.period}`)),
    ),
    fixedPage(
      "approach",
      PAGES.approach.title,
      APPROACH.intro,
      `## ${APPROACH.layers.heading}`,
      APPROACH.layers.text,
      `## ${APPROACH.groupsHeading}`,
      list(FRAMEWORK_GROUPS.map((g) => `**${g.name}** (${g.job}): ${g.frameworks}`)),
      `## ${APPROACH.backward.heading}`,
      APPROACH.backward.text,
      `## ${APPROACH.inUse.heading}`,
      APPROACH.inUse.text,
    ),
    fixedPage(
      "experience",
      PAGES.experience.title,
      "## Case studies",
      list(caseStudies.map(caseStudyLine)),
      "## Timeline",
      ...EXPERIENCE.map((job) =>
        [
          `### ${job.role}`,
          `${job.officialTitle ? `${job.officialTitle}, ` : ""}${job.company}, ${job.location}, ${job.period}`,
          list(job.highlights.map((h) => (typeof h === "string" ? h : link(h.text, h.href)))),
        ].join("\n\n"),
      ),
      "## Skills",
      ...Object.values(SKILLS).map((g) => `### ${g.title}\n\n${list(g.items)}`),
    ),
    fixedPage(
      "projects",
      PAGES.projects.title,
      PAGES.projects.description,
      ...PROJECTS.flatMap((p) => [
        `## ${p.name}`,
        `${p.tagline}. ${p.status}.${p.href ? ` ${link("Visit", p.href)}.` : ""}`,
        p.summary,
        list(p.highlights),
        `Built with ${p.stack.join(", ")}.`,
        relatedPosts(p.relatedPosts),
      ]),
    ),
    fixedPage(
      "blog",
      PAGES.blog.title,
      PAGES.blog.description,
      list(
        posts.map(
          (p) => `${link(p.title, `/blog/${p.slug}`)} (${formatPostDate(p.publishedAt)}): ${p.description}`,
        ),
      ),
    ),
    fixedPage(
      "contact",
      PAGES.contact.title,
      PAGES.contact.description,
      list([
        `Email: ${link(SITE.email, `mailto:${SITE.email}`)}`,
        `LinkedIn: ${SITE.linkedin}`,
        `Location: ${SITE.location}`,
        `Contact form: ${link(`${SITE.url}/contact`, "/contact")}`,
      ]),
    ),
    fixedPage(
      "terms",
      PAGES.terms.title,
      `Last updated ${formatPostDate(TERMS_UPDATED)}.`,
      ...TERMS,
    ),
    ...caseStudies.map(caseStudyPage),
    ...posts.map(
      (p): SitePage => ({
        path: `/blog/${p.slug}`,
        title: p.title,
        description: p.description,
        section: "blog",
        markdown: markdown(
          `# ${p.title}`,
          `By ${SITE.name}, ${formatPostDate(p.publishedAt)}. ${p.category}.`,
          ...p.content,
        ),
      }),
    ),
  ];
}
