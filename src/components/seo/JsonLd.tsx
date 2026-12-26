import type { BlogPost } from "@/content/blog/types";
import { SIDE_PROJECTS, type SideProjectId } from "@/content/home";
import { PAGES } from "@/content/pages";
import { PROJECTS, type Project } from "@/content/projects";
import { getFeaturedCaseStudies } from "@/lib/case-studies";
import { SITE } from "@/lib/constants";

/** IDs let nodes on any page point at the one Person and WebSite in the layout. */
const PERSON = { "@id": `${SITE.url}/#person` };
const WEBSITE = { "@id": `${SITE.url}/#website` };

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    ...PERSON,
    name: "Andrew Swan",
    image: `${SITE.url}/headshot.jpg`,
    worksFor: { "@type": "Organization", name: "Colibri Group" },
    jobTitle: "AI Enablement & Learning Operations",
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    sameAs: [SITE.linkedin],
    knowsAbout: [
      "AI Enablement",
      "AI Process Optimization",
      "AI Adoption and Change Management",
      "Process Automation",
      "Robotic Process Automation",
      "Human-in-the-Loop Automation",
      "Learning Technology Architecture",
      "Instructional Design",
      "Learning Architecture",
      "AI Integration in Learning",
      "Learning Management Systems",
      "WCAG Accessibility",
      "Workflow Automation",
      "xAPI",
      "SCORM",
      "LTI",
      "Enterprise Learning Systems",
      "Systems Thinking",
      "Platform Strategy",
      "Cross-Functional Leadership",
      "Change Management",
      "Learning Operations",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Western Governors University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Utah Valley University",
      },
    ],
  };

  return <JsonLd data={data} />;
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    ...WEBSITE,
    publisher: PERSON,
    name: SITE.title,
    url: SITE.url,
    description: SITE.description,
  };

  return <JsonLd data={data} />;
}

export function ArticleJsonLd({
  title,
  description,
  url,
  publishedAt,
  updatedAt = publishedAt,
}: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    datePublished: publishedAt,
    dateModified: updatedAt,
    author: {
      "@type": "Person",
      ...PERSON,
      name: "Andrew Swan",
      url: SITE.url,
    },
  };

  return <JsonLd data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; href: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.href}`,
    })),
  };

  return <JsonLd data={data} />;
}

const sideProject = (id: SideProjectId) => SIDE_PROJECTS.find((p) => p.id === id)!;

function softwareApplication(p: Project) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE.url}/projects#${p.slug}`,
    name: p.name,
    description: p.summary,
    ...(p.href && { url: p.href }),
    creator: PERSON,
  };
}

/** The home page: a profile, the featured case studies, and the organizations and app shown on it. */
export function HomeJsonLd() {
  const meritGames = sideProject("merit-games");
  const summit = sideProject("summit-percussion");
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE.url}/#webpage`,
        url: SITE.url,
        name: PAGES.home.title,
        description: PAGES.home.description,
        isPartOf: WEBSITE,
        mainEntity: PERSON,
      },
      {
        "@type": "ItemList",
        name: "Selected case studies",
        itemListElement: getFeaturedCaseStudies().map((cs, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: cs.title,
          url: `${SITE.url}/experience/${cs.slug}`,
        })),
      },
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#merit-games`,
        name: meritGames.name,
        description:
          "A Utah LLC that publishes tabletop games, starting with a cooperative card game.",
        url: meritGames.href,
        logo: `${SITE.url}/${encodeURIComponent("MERIT game logo C1b2_full color.png")}`,
        address: { "@type": "PostalAddress", addressRegion: "UT", addressCountry: "US" },
        founder: PERSON,
      },
      {
        "@type": "NGO",
        "@id": `${SITE.url}/#summit-percussion`,
        name: summit.name,
        description:
          "A 501(c)(3) that helps Nebo School District percussionists pay their DCI tuition.",
        url: summit.href,
        nonprofitStatus: "https://schema.org/Nonprofit501c3",
        founder: PERSON,
      },
      ...PROJECTS.filter((p) => p.slug === "d2r-randomizer").map(softwareApplication),
    ],
  };

  return <JsonLd data={data} />;
}

export function ProjectsJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: PAGES.projects.title,
    description: PAGES.projects.description,
    url: `${SITE.url}${PAGES.projects.path}`,
    isPartOf: WEBSITE,
    hasPart: PROJECTS.map(softwareApplication),
  };

  return <JsonLd data={data} />;
}

export function BlogJsonLd({ posts }: { posts: BlogPost[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE.name}'s blog`,
    description: PAGES.blog.description,
    url: `${SITE.url}${PAGES.blog.path}`,
    isPartOf: WEBSITE,
    author: PERSON,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      url: `${SITE.url}/blog/${p.slug}`,
      datePublished: p.publishedAt,
      author: PERSON,
    })),
  };

  return <JsonLd data={data} />;
}
