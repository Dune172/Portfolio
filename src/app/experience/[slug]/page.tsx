import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { MetricCard } from "@/components/ui/MetricCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/case-studies";
import { SITE } from "@/lib/constants";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import {
  TagforceDiagram,
  LlmCopilotsDiagram,
  WcagDiagram,
  LmsDiagram,
  RiseRoiDiagram,
  RiseTimeSplitDiagram,
  ContentStudioWorkflowDiagram,
  GuidedCreationDiagram,
  DesignCoachDiagram,
  ThriveFindingsDiagram,
} from "@/components/case-studies/Diagrams";
import { CaseStudyVideo } from "@/components/case-studies/CaseStudyVideo";
import type { CaseStudySection } from "@/content/case-studies/types";

type PlacedDiagram = { after: CaseStudySection; Component: React.ComponentType };

const DIAGRAMS: Record<string, PlacedDiagram[]> = {
  "tagforce-automation-platform": [{ after: "solution", Component: TagforceDiagram }],
  "llm-copilot-integration": [{ after: "solution", Component: LlmCopilotsDiagram }],
  "wcag-accessibility-at-scale": [{ after: "solution", Component: WcagDiagram }],
  "enterprise-lms-administration": [{ after: "solution", Component: LmsDiagram }],
  "rise-course-builder": [
    { after: "results", Component: RiseRoiDiagram },
    { after: "results", Component: RiseTimeSplitDiagram },
  ],
  "content-studio": [
    { after: "challenge", Component: ContentStudioWorkflowDiagram },
    { after: "solution", Component: GuidedCreationDiagram },
    { after: "solution", Component: DesignCoachDiagram },
  ],
  "thrive-pilot-review": [{ after: "approach", Component: ThriveFindingsDiagram }],
};

export function generateStaticParams() {
  return getAllCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};

  return {
    title: cs.title,
    description: cs.description,
    openGraph: {
      title: cs.title,
      description: cs.description,
      type: "article",
      publishedTime: cs.publishedAt,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const diagrams = DIAGRAMS[cs.slug] ?? [];

  /** Diagrams, then videos, that follow a given section. */
  const extrasAfter = (section: CaseStudySection) => (
    <>
      {diagrams
        .filter((d) => d.after === section)
        .map(({ Component }, i) => (
          <Component key={`d-${i}`} />
        ))}
      {(cs.videos ?? [])
        .filter((v) => v.after === section)
        .map((v) => (
          <CaseStudyVideo key={v.src} video={v} />
        ))}
    </>
  );

  const sections: { key: CaseStudySection; heading: string; content: string }[] = [
    { key: "challenge", heading: "The Challenge", content: cs.challenge },
    { key: "approach", heading: "The Approach", content: cs.approach },
    { key: "solution", heading: "The Solution", content: cs.solution },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Experience", href: "/experience" },
          { name: cs.title, href: `/experience/${cs.slug}` },
        ]}
      />
      <ArticleJsonLd
        title={cs.title}
        description={cs.description}
        url={`${SITE.url}/experience/${cs.slug}`}
        publishedAt={cs.publishedAt}
      />

      {/* Header */}
      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Badge className="border-cobalt/30 bg-cobalt/10 text-stone-300">
            {cs.category}
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold leading-tight text-stone-50 sm:text-4xl">
            {cs.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-400">
            {cs.description}
          </p>
          <div className="mt-8 flex items-baseline gap-3">
            <span
              className="text-5xl font-semibold text-stone-200"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {cs.heroMetric.value}
            </span>
            <span className="text-sm uppercase tracking-wide text-stone-500">
              {cs.heroMetric.label}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <Section>
        <article className="mx-auto max-w-2xl">
          {sections.map((s, i) => (
            <Reveal key={s.heading}>
              <div className="mb-14">
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                    0{i + 1}
                  </span>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <h2 className="text-2xl font-semibold text-ink">
                  {s.heading}
                </h2>
                <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                  {s.content}
                </p>
                {extrasAfter(s.key)}
              </div>
            </Reveal>
          ))}

          {/* Results */}
          <Reveal>
            <div className="mb-14">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                  04
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h2 className="text-2xl font-semibold text-ink">The Results</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {cs.results.metrics.map((m) => (
                  <MetricCard key={m.label} value={m.value} label={m.label} />
                ))}
              </div>
              <p className="mt-8 text-[17px] leading-[1.8] text-ink-light">
                {cs.results.narrative}
              </p>
              {extrasAfter("results")}
            </div>
          </Reveal>

          {/* Reflection */}
          <Reveal>
            <div className="mb-14 border-l-2 border-cobalt bg-cobalt-light p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink">Reflection</h2>
              <p className="mt-4 text-[17px] italic leading-[1.8] text-ink-light">
                {cs.reflection}
              </p>
            </div>
          </Reveal>

          <RelatedPosts slugs={cs.relatedPosts} />

          <hr className="rule mb-10" />

          <Reveal>
            <div className="flex gap-4">
              <Button href="/experience" variant="secondary">
                All Case Studies
              </Button>
              <Button href="/contact">Get In Touch</Button>
            </div>
          </Reveal>
        </article>
      </Section>
    </>
  );
}
