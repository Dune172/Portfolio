import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "How I Design Learning",
  description:
    "The learning-design frameworks I build with, grouped by the job each one does in a course, each with a rule for when it applies.",
  alternates: { canonical: "/approach" },
};

const GROUPS: { name: string; job: string; frameworks: string }[] = [
  {
    name: "Objectives and structure",
    job: "what learners will do, and in what order",
    frameworks:
      "Mager's three-part objectives, revised Bloom's taxonomy, Biggs's constructive alignment, Gagné's nine events, Merrill's first principles",
  },
  {
    name: "Screen and load",
    job: "the rules for a single screen",
    frameworks: "Sweller's cognitive load theory, Mayer's multimedia principles, expertise reversal",
  },
  {
    name: "Practice and durability",
    job: "what makes learning stick",
    frameworks:
      "Retrieval practice, worked examples with fading, feedback that teaches (Hattie & Timperley), ICAP (Chi & Wylie)",
  },
  {
    name: "Learner and transfer",
    job: "why learners care, and whether it worked",
    frameworks: "Moore's action mapping, self-determination theory, Thalheimer's LTEM",
  },
  {
    name: "Floor and guardrails",
    job: "the minimum every course clears",
    frameworks: "WCAG 2.2, UDL and plain language; no learning styles and no learning pyramid",
  },
];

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
            Every framework I use has a job in the course and a rule for when
            it applies, so a designer can follow it and an AI tool can check
            against it.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-2xl space-y-14">
          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">The learning layer, with style on top</h2>
            <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
              How a course teaches is separate from how it looks and sounds. A
              brand can change the voice and the visuals. It can&rsquo;t remove
              the worked example.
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
            <h2 className="text-2xl font-semibold text-ink">Grouped by the job they do</h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {GROUPS.map((g) => (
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
            <h2 className="text-2xl font-semibold text-ink">Backward design, one to one</h2>
            <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
              A course objective fans out into lesson objectives. Each lesson
              objective gets the assessment questions that prove it, and the
              content is written for those questions, not the other way around.
            </p>
          </Reveal>

          <Reveal>
            <div className="border-l-2 border-cobalt bg-cobalt-light p-6">
              <h2 className="text-xl font-semibold text-ink">Where this shows up</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-light">
                These rules are what the AI coaches in{" "}
                <Link href="/experience/content-studio" className="text-cobalt underline underline-offset-4 hover:text-ink">
                  Content Studio
                </Link>{" "}
                check a draft against, so every suggestion can name the
                principle behind it.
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
