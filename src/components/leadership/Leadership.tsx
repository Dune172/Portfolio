import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { LEADERSHIP, type LeadershipItem } from "@/content/leadership";

function Metrics({ item }: { item: LeadershipItem }) {
  return (
    <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-border py-4">
      {item.metrics.map((m) => (
        <div key={m.label}>
          <dt className="sr-only">{m.label}</dt>
          <dd className="text-2xl font-semibold leading-none text-ink">{m.value}</dd>
          <dd className="mt-1.5 text-[11px] uppercase tracking-[0.15em] text-muted">
            {m.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Header({ item }: { item: LeadershipItem }) {
  return (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cobalt">
        {item.kind}
      </p>
      <h3 className="mt-2 text-xl font-semibold leading-snug text-ink">{item.role}</h3>
      <p className="text-sm text-muted">{item.where}</p>
    </>
  );
}

/** Leadership cards for the About page. */
export function LeadershipDetail() {
  return (
    <div className="not-prose grid gap-5 sm:grid-cols-2">
      {LEADERSHIP.map((item) => (
        <Reveal key={item.id} className="h-full">
          <section
            id={`lead-${item.id}`}
            className="h-full rounded-md border border-border bg-white/60 p-6"
          >
            <Header item={item} />
            <Metrics item={item} />
            <p className="mt-4 text-[15px] leading-relaxed text-ink-light">{item.summary}</p>
          </section>
        </Reveal>
      ))}
    </div>
  );
}

