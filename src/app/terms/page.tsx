import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PostBody } from "@/components/blog/PostBody";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PAGES, pageMetadata } from "@/content/pages";
import { TERMS, TERMS_UPDATED } from "@/content/terms";
import { formatPostDate } from "@/lib/blog";

export const metadata: Metadata = pageMetadata("terms");

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: PAGES.terms.title, href: PAGES.terms.path },
        ]}
      />

      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h1 className="text-3xl font-semibold text-stone-50 sm:text-4xl">{PAGES.terms.title}</h1>
          <p className="mt-4 text-sm text-stone-400">
            Last updated <time dateTime={TERMS_UPDATED}>{formatPostDate(TERMS_UPDATED)}</time>
          </p>
        </div>
      </section>

      <Section>
        <PostBody content={TERMS} />
      </Section>
    </>
  );
}
