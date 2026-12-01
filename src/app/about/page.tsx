import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LeadershipDetail } from "@/components/leadership/Leadership";
import { LEADERSHIP_INTRO, LEADERSHIP_STYLE } from "@/content/leadership";
import { EDUCATION } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "How accounting, instructional design and a habit of building tools add up to AI education: building AI products, and teaching people so the change sticks.",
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

      {/* Narrative — impact-first structure */}
      <Section>
        <article className="mx-auto max-w-2xl space-y-7 text-[17px] leading-[1.8] text-ink-light">
          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">What I do now</h2>
          </Reveal>

          <Reveal>
            <p>
              At Colibri Group, I lead the design and deployment of learning
              technology systems across course development, quality assurance,
              and content operations. I built TAGFORCE, a custom automation
              platform that reduced course production time by 60% and saves over
              $200K annually. I drove enterprise AI adoption by embedding custom
              LLM copilots across three teams &mdash; Design, QA, and Data
              &mdash; delivering 30&ndash;60% efficiency gains with sustained,
              ongoing usage. I architected an accessibility framework built
              on WCAG 2.1 AAA criteria that shifted accessibility from a post-production checklist to an
              integrated design standard across 45+ courses.
            </p>
          </Reveal>

          <Reveal>
            <p>
              At Colibri I also built{" "}
              <Link
                href="/experience/thrive-player"
                className="underline decoration-terra/40 decoration-1 underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
              >
                Thrive Player
              </Link>
              , a pilot that runs a course inside a Claude chat. Claude coaches
              between interactive cards and reviews what learners build, and
              the server withholds the grading criteria until review. It is
              the question I most want to keep working on: how a product can
              teach someone to use it well.
            </p>
          </Reveal>

          <Reveal>
            <p>
              Alongside it are two course-production tools: a Chrome
              extension that builds Rise 360 lessons straight from Word
              storyboards, and a Python pipeline that drives Storyline 360 from
              storyboard to narrated, timed course. Both follow the same rule:
              automation may change a course&rsquo;s structure, never its
              wording, and a check proves it.
            </p>
          </Reveal>

          <Reveal>
            <p>
              That work spans three domains: architecting learning ecosystems,
              automating development operations, and building the analytics
              infrastructure that proves it all works. I don&rsquo;t just build
              solutions &mdash; I identify operational bottlenecks, propose
              strategy to leadership, build and deploy the tools, train the
              teams, and measure the business impact.
            </p>
          </Reveal>

          <hr className="rule my-10" />

          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">How I got here</h2>
          </Reveal>

          <Reveal>
            <p>
              I started in accounting at The VOID, working on financial
              systems, audit processes, and operational analysis. That
              background gave me something most learning designers don&rsquo;t
              have: a systems-thinking lens and an instinct for ROI. When I
              pivoted to instructional design, I brought that operational mindset
              with me.
            </p>
          </Reveal>

          <Reveal>
            <p>
              My M.Ed. in Instructional Design from WGU gave me the pedagogical
              foundation. My first learning role at Ameritech College &mdash;
              administering an LMS serving 2,000+ users &mdash; gave me the
              operational backbone. At Colibri, I found the space to combine
              both: designing the learner experience and engineering the
              ecosystem that makes it possible.
            </p>
          </Reveal>

          <hr className="rule my-10" />

          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">
              How I teach AI
            </h2>
          </Reveal>

          <Reveal>
            <p>
              It starts with the workflow, not the model. I map where a
              team&rsquo;s time actually goes, separate the steps that need
              human judgment from the ones that are mechanical, and automate the
              mechanical ones with guardrails the team can see: a check that no
              wording changed, a sign-off before anything builds, a report of
              every difference. Then I train people on the new way of working
              and measure whether it stuck. That last part is where most
              rollouts fail, and it&rsquo;s where a learning background pays
              off.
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

          <Reveal>
            <p>{LEADERSHIP_STYLE}</p>
          </Reveal>

          <hr className="rule my-10" />

          <Reveal>
            <h2 className="text-2xl font-semibold text-ink">
              Beyond the day job
            </h2>
          </Reveal>

          <Reveal>
            <p>
              I designed a board game and took it to Kickstarter; the campaign
              failed and it never shipped. I founded Summit Percussion
              Scholarship, a 501(c)(3) helping youth in Utah participate in Drum
              Corps International. I&rsquo;m bilingual in English and Danish. I
              bring the same energy to everything I do: find a system, understand
              it deeply, and make it better.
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
              <Button href="/experience#work">See My Work</Button>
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
