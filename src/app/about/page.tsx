import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LeadershipDetail } from "@/components/leadership/Leadership";
import { LEADERSHIP_INTRO } from "@/content/leadership";
import { EDUCATION } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "How accounting, instructional design and a habit of building tools add up to AI enablement: mapping how teams work, automating the mechanical parts, and training people so the change sticks.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
            About
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight text-stone-50 sm:text-4xl lg:text-[2.75rem]">
            Most AI rollouts stall at adoption,
            <br className="hidden sm:block" />
            not at the technology.
            <br />
            <span className="italic text-stone-400">
              Adoption is a learning problem. That&rsquo;s my field.
            </span>
          </h1>
        </div>
      </section>

      {/* Narrative */}
      <Section>
        <article className="mx-auto max-w-2xl space-y-7 text-[17px] leading-[1.8] text-ink-light">
          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">What I do now</h2>
          </Reveal>

          <Reveal>
            <p>
              At Colibri Group I build the tools and the training that help
              teams adopt AI and automation. I built TAGFORCE, an automation
              platform that cut course production time by 60% and saves over
              $200K a year. I led the rollout of LLM copilots to three teams,
              where managers reported 30&ndash;60% efficiency gains. I built
              Rise Course Builder, which saved $8,958 in its first month, and
              made WCAG 2.1 AAA criteria part of the design process across 45+
              courses.
            </p>
          </Reveal>

          <Reveal>
            <p>
              Two rules run through all of it. Automation can change a
              course&rsquo;s structure, never its wording, and a check proves
              it. AI drafts and advises, and a person decides.{" "}
              <Link
                href="/approach"
                className="font-semibold text-cobalt underline-offset-4 hover:underline"
              >
                How I design learning &rarr;
              </Link>
            </p>
          </Reveal>

          <hr className="rule my-10" />

          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">How I got here</h2>
          </Reveal>

          <Reveal>
            <p>
              I started as an accountant at The VOID, which gave me an
              instinct for systems and ROI. An M.Ed. in Instructional Design
              and an LMS role at Ameritech College came next. At Colibri I
              combine the two: designing how people learn, and building the
              systems that deliver it.
            </p>
          </Reveal>

          <hr className="rule my-10" />

          <Reveal>
            <h2 id="leadership" className="scroll-mt-24 text-2xl font-semibold text-ink">
              How I lead
            </h2>
          </Reveal>

          <Reveal>
            <p>{LEADERSHIP_INTRO}</p>
          </Reveal>

          <LeadershipDetail />

          <hr className="rule my-10" />

          <Reveal>
            <p>
              On my own time I build software, from an AI writing coach to a live
              game randomizer (see{" "}
              <Link
                href="/projects"
                className="font-semibold text-cobalt underline-offset-4 hover:underline"
              >
                Projects
              </Link>
              ). I&rsquo;m bilingual in English and Danish.
            </p>
          </Reveal>
        </article>
      </Section>

      {/* Education */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="text-3xl font-semibold text-ink">Education</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {EDUCATION.map((ed, i) => (
              <Reveal key={ed.degree} delay={0.1 * i}>
                <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-ink">
                    {ed.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{ed.school}</p>
                  <p className="mt-0.5 text-sm text-muted">{ed.period}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex gap-4">
              <Button href="/experience">See My Work</Button>
              <a
                href="/andrew-swan-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-stone-300 px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-all hover:border-ink hover:bg-ink hover:text-stone-50"
              >
                Download Resume
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
