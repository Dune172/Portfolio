import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERIENCE, SKILLS } from "@/lib/constants";
import { getAllCaseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Experience & Skills",
  description:
    "Case studies, career timeline and skills: automation platforms, AI copilot rollouts and AI course design for learning teams.",
};

export default function ExperiencePage() {
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
            Experience
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-stone-50 sm:text-4xl">
            The work, with the numbers
          </h1>
        </div>
      </section>

      {/* Case Studies */}
      <Section>
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cobalt">
            Case Studies
          </p>
          <hr className="rule mt-6" />
        </Reveal>

        <div className="space-y-0">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={0.05 * i}>
              <Link href={`/experience/${cs.slug}`} className="group block">
                {i > 0 && <hr className="rule" />}
                <div className="grid gap-4 py-8 md:grid-cols-[1fr_200px] md:items-center">
                  <div>
                    <Badge>{cs.category}</Badge>
                    <h2 className="mt-3 text-xl font-semibold text-ink transition-colors group-hover:text-cobalt">
                      {cs.title}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                      {cs.cardSubtitle ?? cs.description}
                    </p>
                  </div>
                  <div className="md:text-right">
                    <p
                      className="text-4xl font-semibold text-terra"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {cs.heroMetric.value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-muted">
                      {cs.heroMetric.label}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cobalt">
              Timeline
            </p>
          </Reveal>
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.role} delay={0.05 * i}>
              <div>
                {i > 0 && <hr className="rule my-0" />}
                <div className="py-8">
                  <h2 className="text-xl font-semibold text-ink">{job.role}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {job.officialTitle
                      ? `${job.officialTitle}, ${job.company}`
                      : job.company}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.15em] text-cobalt">
                    {job.location} &middot; <time>{job.period}</time>
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {job.highlights.map((h) => {
                      const key = typeof h === "string" ? h : h.text;
                      return (
                        <li
                          key={key}
                          className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-light"
                        >
                          <span
                            className="mt-[9px] h-px w-3 shrink-0 bg-terra"
                            aria-hidden="true"
                          />
                          {typeof h === "string" ? (
                            h
                          ) : (
                            <Link
                              href={h.href}
                              className="underline decoration-terra/40 decoration-1 underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
                            >
                              {h.text}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section>
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cobalt">
            Skills
          </p>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {Object.values(SKILLS).map((group, i) => (
            <Reveal key={group.title} delay={0.08 * i}>
              <div className="h-full rounded-lg border border-border bg-background p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
                <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <Badge>{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
