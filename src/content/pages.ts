import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

/** Title and description of each fixed page, for its metadata, its Markdown version and llms.txt. */
export const PAGES = {
  home: {
    path: "/",
    title: "Andrew Swan — AI Enablement & Learning Operations",
    description:
      "I make AI and automation work inside real teams: workflow mapping, custom tooling and LLM copilots, and the training that makes adoption stick. 60% faster course production and $200K+ in annual savings at Colibri Group.",
  },
  about: {
    path: "/about",
    title: "About",
    description:
      "How accounting, instructional design and a habit of building tools add up to AI enablement: mapping how teams work, automating the mechanical parts, and training people so the change sticks.",
  },
  approach: {
    path: "/approach",
    title: "How I Design Learning",
    description:
      "The learning-design frameworks I build with, grouped by the job each one does in a course, each with a rule for when it applies.",
  },
  experience: {
    path: "/experience",
    title: "Experience & Skills",
    description:
      "Case studies, career timeline and skills: automation platforms, AI copilot rollouts and AI course design for learning teams.",
  },
  projects: {
    path: "/projects",
    title: "Projects",
    description:
      "Software I design and build outside my day job: an AI writing coach with a confidentiality gate, a seeded Diablo II randomizer, tournament software built from a rulebook, and a marching band drill editor.",
  },
  blog: {
    path: "/blog",
    title: "Blog",
    description:
      "Writing on AI enablement, process automation, and learning operations: how to make AI and automation work inside real teams, with the tooling and training that make it stick.",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description:
      "Connect with Andrew Swan about learning architecture, AI integration, or collaboration opportunities.",
  },
  terms: {
    path: "/terms",
    title: "Terms of Use",
    description: `The terms for using ${SITE.url.replace("https://", "")}: quoting and linking, AI tools, logos and links.`,
  },
} as const;

/** Where a page's Markdown version lives: /about → /about.md, / → /index.md. */
export function markdownPath(path: string): string {
  return path === "/" ? "/index.md" : `${path}.md`;
}

/** The canonical link, and a link to the Markdown version, for a page's metadata. */
export function pageAlternates(path: string): Metadata["alternates"] {
  return { canonical: path, types: { "text/markdown": markdownPath(path) } };
}

export function pageMetadata(key: keyof typeof PAGES): Metadata {
  const { path, title, description } = PAGES[key];
  return { title, description, alternates: pageAlternates(path) };
}
