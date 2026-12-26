import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { InlineText } from "@/components/blog/PostBody";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { APPROACH, FRAMEWORK_GROUPS } from "@/content/approach";
import { pageMetadata } from "@/content/pages";

export const metadata: Metadata = pageMetadata("approach");

export default function ApproachPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Approach", href: "/approach" },
        ]}
      />

      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
            Approach
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-stone-50 sm:text-4xl">
            Frameworks as wiring,{" "}
            <span className="italic text-stone-400">not a reading list.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-400">
            {APPROACH.intro}
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-2xl space-y-14">
          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">{APPROACH.layers.heading}</h2>
            <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
              {APPROACH.layers.text}
            </p>
            <figure
              className="mx-auto mt-8 max-w-md"
              aria-label="Diagram: a thin style layer sitting on a much larger learning layer"
            >
              <div className="mx-auto w-2/3 border border-border bg-background py-3 text-center text-sm font-semibold text-ink-light">
                Style
                <span className="block text-xs font-normal text-muted">voice, brand, visuals</span>
              </div>
              <div className="mt-1 bg-cobalt py-8 text-center text-white">
                <span className="text-lg font-semibold">Learning layer</span>
                <span className="block text-xs text-white/80">
                  objectives, sequence, practice, feedback, guardrails
                </span>
              </div>
            </figure>
          </Reveal>

          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">{APPROACH.groupsHeading}</h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {FRAMEWORK_GROUPS.map((g) => (
                <div key={g.name} className="py-4">
                  <dt className="font-semibold text-ink">
                    {g.name}
                    <span className="font-normal text-muted">: {g.job}</span>
                  </dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-ink-light">{g.frameworks}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">{APPROACH.backward.heading}</h2>
            <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
              {APPROACH.backward.text}
            </p>
          </Reveal>

          <Reveal>
            <div className="border-l-2 border-cobalt bg-cobalt-light p-6">
              <h2 className="text-xl font-semibold text-ink">{APPROACH.inUse.heading}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-light">
                <InlineText text={APPROACH.inUse.text} />
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex gap-4">
              <Button href="/experience" variant="secondary">
                See the Work
              </Button>
              <Button href="/contact">Get In Touch</Button>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
