import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Andrew Swan about AI products, AI education, and how teams learn to use both.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
            Contact
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-stone-50 sm:text-4xl">
            Let&rsquo;s Build Something{" "}
            <span className="italic text-stone-400">Together</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-400">
            Working on AI products, AI education, or how people learn to use
            either? I&rsquo;d love to compare notes.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-xl">
          {/* Direct links */}
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              <a
                href={`mailto:${SITE.email}`}
                className="group rounded-lg border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                  Email
                </p>
                <p className="mt-2 text-base text-ink transition-colors group-hover:text-cobalt">
                  {SITE.email}
                </p>
              </a>

              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                  LinkedIn
                </p>
                <p className="mt-2 text-base text-ink transition-colors group-hover:text-cobalt">
                  Connect with me
                </p>
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
