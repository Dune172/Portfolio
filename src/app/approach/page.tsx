import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "How I Design Learning",
  description:
    "The learning-design frameworks I build with, organized by the job each one does in a product: objectives, screens, practice, motivation and guardrails, with the rule that says when each one applies.",
  alternates: { canonical: "/approach" },
};

type Tier = "Evidence" | "Heuristic" | "Guardrail" | "Standard";

const TIERS: { tier: Tier; meaning: string }[] = [
  { tier: "Evidence", meaning: "Backed by an effect size or a controlled finding" },
  { tier: "Heuristic", meaning: "A practitioner model; useful, but weighted lower" },
  { tier: "Guardrail", meaning: "A myth or trap to design against" },
  { tier: "Standard", meaning: "A compliance or program-level baseline" },
];

const GROUPS: {
  name: string;
  job: string;
  items: { name: string; source: string; tier: Tier; rule: string }[];
}[] = [
  {
    name: "Objectives and structure",
    job: "The spine: what learners will do, and in what order.",
    items: [
      { name: "Three-part objectives", source: "Mager", tier: "Evidence", rule: "Every objective names a performance, its conditions and a criterion. “Understand” and “know” are rejected. The criterion sets the passing score; there is no default 80%." },
      { name: "Revised Bloom's taxonomy", source: "Anderson & Krathwohl", tier: "Evidence", rule: "A Bloom level is not a difficulty setting. It comes from the objective's verb and the audience, never from a wish to look rigorous." },
      { name: "Constructive alignment", source: "Biggs", tier: "Evidence", rule: "Objective, content, practice and assessment sit at the same level. It runs as a check after drafting, not as a generator." },
      { name: "Nine Events / First Principles", source: "Gagné; Merrill", tier: "Evidence", rule: "One sequencer per module. Gagné for beginners and required orders; Merrill's problem-first sequence once learners hold the basics." },
    ],
  },
  {
    name: "Screen and load",
    job: "The rules for a single screen; the easiest group to automate.",
    items: [
      { name: "Cognitive load theory", source: "Sweller", tier: "Evidence", rule: "One idea per screen, chunked and segmented, and the lean version by default." },
      { name: "Multimedia principles", source: "Mayer", tier: "Evidence", rule: "Applied in order of effect size. Contiguity, segmenting and continuity are treated as one coherence rule." },
      { name: "Expertise reversal", source: "Kalyuga et al.", tier: "Evidence", rule: "Support that helps novices slows experts, so support fades, but only where the learner's path can actually vary." },
    ],
  },
  {
    name: "Practice and durability",
    job: "What makes learning stick after the course ends.",
    items: [
      { name: "Retrieval practice", source: "Roediger & Karpicke", tier: "Evidence", rule: "Knowledge checks are practice, not gates. A separate quiz does the gatekeeping." },
      { name: "Worked examples, then fading", source: "Sweller & Cooper", tier: "Evidence", rule: "Show it worked, practice with scaffolds, then take the scaffolds away for the check." },
      { name: "Feedback that teaches", source: "Hattie & Timperley", tier: "Evidence", rule: "Every wrong answer gets the why and a next step. Deeper levels get re-teaching, not just a correction." },
      { name: "ICAP engagement", source: "Chi & Wylie", tier: "Evidence", rule: "Interactive beats constructive beats active beats passive. It's the citation for “doing beats reading.”" },
      { name: "Confidence calibration", source: "Dunlosky & Rawson", tier: "Evidence", rule: "Ask for a prediction before the answer, report the gap, and never treat confidence as competence." },
    ],
  },
  {
    name: "Learner and transfer",
    job: "Why learners care, and whether it worked.",
    items: [
      { name: "Action mapping", source: "Moore", tier: "Heuristic", rule: "Start from the business goal and observable behavior, and let it decide what content survives." },
      { name: "Self-determination theory", source: "Ryan & Deci", tier: "Evidence", rule: "In mandatory training, motivation comes from explaining why the rule exists, explanation-first feedback, a logical order and real scenarios." },
      { name: "LTEM", source: "Thalheimer", tier: "Heuristic", rule: "The evaluation model for design decisions. Kirkpatrick is kept for reporting, and satisfaction scores never count as learning." },
    ],
  },
  {
    name: "Floor and guardrails",
    job: "Pass or fail, not optimized: the minimum every course clears.",
    items: [
      { name: "WCAG 2.2 and UDL", source: "W3C; CAST", tier: "Standard", rule: "QA records a verdict for each success criterion, not each asset. UDL sets the routes into the content." },
      { name: "Plain language", source: "plainlanguage.gov", tier: "Standard", rule: "Readability applies around required terminology, never through it." },
      { name: "Learning styles", source: "Pashler et al.", tier: "Guardrail", rule: "Never offer or act on a “learning style” setting. Choosing a format for the content is still fine." },
      { name: "The learning pyramid", source: "Neelen & Kirschner", tier: "Guardrail", rule: "Retention percentages are banned. Cite ICAP instead." },
    ],
  },
];

const BACKWARD = [
  { level: "Course objective", note: "One broad, transfer-level outcome", link: "fans out" },
  { level: "Lesson objectives", note: "Measurable slices of the course goal", link: "fans out" },
  { level: "Assessment questions", note: "Each built to prove its lesson objective", link: "one to one" },
  { level: "Content", note: "Written for that exact question", link: null },
];

const BLOOMS = [
  { level: "Remember", action: "Recall facts and terms", fits: "Flashcards, multiple choice, matching", avoid: "Branching, ranking", mix: "10–15%" },
  { level: "Understand", action: "Explain, classify, summarize", fits: "Questions in context, sorting, labeled graphics", avoid: "Open answers with no rubric", mix: "20–25%" },
  { level: "Apply", action: "Use it in a new situation", fits: "Scenario with a check drawn from it, branching", avoid: "Simple recall", mix: "35–40%" },
  { level: "Analyze", action: "Break down and differentiate", fits: "Sorting and ranking, case analysis, multi-step cases", avoid: "Single right/wrong with no nuance", mix: "20–25%" },
  { level: "Evaluate / Create", action: "Judge, justify, produce", fits: "Scenarios that require justification, simulations, build-a-response", avoid: "Single-answer multiple choice", mix: "5–10%" },
];

const MODULE = [
  { section: "Hook", purpose: "Create a felt need and activate what learners already know", screens: "1–2" },
  { section: "Objectives", purpose: "Say what learners will be able to do", screens: "1" },
  { section: "Content", purpose: "Core instruction, chunked, simple to complex", screens: "4–10" },
  { section: "Worked example", purpose: "Model it in a realistic context", screens: "2–4" },
  { section: "Practice", purpose: "Apply it with feedback and scaffolds", screens: "2–4" },
  { section: "Knowledge check", purpose: "Perform independently, scaffolds removed", screens: "2–4" },
  { section: "Summary", purpose: "Consolidate, call back to the hook, point ahead", screens: "1–2" },
];

const LEVERS = [
  { name: "Improve clarity", actions: ["Rewrite explanations for high-error objectives", "Worked examples set in real on-the-job moments", "Short misconception busters", "A sharper relevance hook"] },
  { name: "Increase retrieval and practice", actions: ["Low-stakes checks every 3–5 minutes", "Spaced retrieval in later modules", "Recall instead of recognition where it fits"] },
  { name: "Strengthen alignment", actions: ["Every item maps to a taught objective", "No surprise items", "Prerequisites before the screens that need them"] },
  { name: "Reduce friction", actions: ["Shorter blocks and better chunking", "Cut redundancy; don't narrate on-screen text word for word", "Micro-summaries and clearer navigation"] },
];

const WEIGHTS = [
  { label: "Learning mastery", pct: 60, note: "Alignment, worked examples, scaffolding, fixing high-error items. The strongest evidence." },
  { label: "Learning efficiency", pct: 25, note: "Segmenting, signaling, chunking, less overload. Established design principles." },
  { label: "Readiness and confidence", pct: 15, note: "Low-stakes practice and clearer instructions. Softer, partly self-reported evidence." },
];

const REFERENCES = [
  "Anderson, L. W., & Krathwohl, D. R. (Eds.). (2001). A taxonomy for learning, teaching, and assessing. Longman.",
  "Biggs, J. (1996). Enhancing teaching through constructive alignment. Higher Education, 32(3), 347–364.",
  "Chi, M. T. H., & Wylie, R. (2014). The ICAP framework. Educational Psychologist, 49(4), 219–243.",
  "Gagné, R. M. (1985). The conditions of learning and theory of instruction (4th ed.). Holt, Rinehart & Winston.",
  "Hattie, J., & Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112.",
  "Mager, R. F. (1997). Preparing instructional objectives (3rd ed.). Center for Effective Performance.",
  "Mayer, R. E. (2021). Multimedia learning (3rd ed.). Cambridge University Press.",
  "Merrill, M. D. (2002). First principles of instruction. ETR&D, 50(3), 43–59.",
  "Moore, C. (2017). Map it: The hands-on guide to strategic training design. Montesa Press.",
  "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3), 249–255.",
  "Sweller, J. (1988). Cognitive load during problem solving. Cognitive Science, 12(2), 257–285.",
  "Thalheimer, W. (2018). The learning-transfer evaluation model (LTEM).",
  "Wiggins, G., & McTighe, J. (2005). Understanding by design (2nd ed.). ASCD.",
];

const tierStyle: Record<Tier, string> = {
  Evidence: "border-cobalt/30 bg-cobalt-light text-cobalt",
  Heuristic: "border-stone-300 bg-stone-100 text-stone-700",
  Guardrail: "border-terra/30 bg-terra-light text-terra",
  Standard: "border-stone-400 bg-background text-ink",
};

function TierChip({ tier }: { tier: Tier }) {
  return (
    <span className={`inline-block border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tierStyle[tier]}`}>
      {tier}
    </span>
  );
}

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">{n}</span>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{children}</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}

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
            Most lists of learning frameworks get collected, cited and never
            opened again. I keep mine as a working set where every framework
            has a job in the product: a rule that rejects a weak draft, a
            template that shapes a module, or a behavior in how a course is
            delivered. Each one comes with a rule for when it applies. A
            framework that can&rsquo;t say when it applies can&rsquo;t become a
            rule, and these days that matters, because AI tools need rules
            they can follow and explain.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl">
          {/* Learning layer */}
          <Reveal>
            <div className="mb-16">
              <Eyebrow n="01">The idea</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">The learning layer, with style on top</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                I separate how a course teaches from how it looks and sounds.
                The learning layer is the framework: specific enough to turn
                into rules, and broad enough to reuse for any audience or
                brand. Style is a thin layer on top of it, not an equal
                partner. A brand can change the voice and the visuals. It
                can&rsquo;t remove the worked example.
              </p>
              <figure className="mx-auto mt-8 max-w-md" aria-label="Diagram: a thin style layer sitting on a much larger learning layer">
                <div className="mx-auto w-2/3 border border-border bg-background py-3 text-center text-sm font-semibold text-ink-light">
                  Style
                  <span className="block text-xs font-normal text-muted">voice, brand, visuals</span>
                </div>
                <div className="mt-1 bg-cobalt py-8 text-center text-white">
                  <span className="text-lg font-semibold">Learning layer</span>
                  <span className="block text-xs text-white/80">objectives, sequence, practice, feedback, guardrails</span>
                </div>
              </figure>
            </div>
          </Reveal>

          {/* Groups */}
          <Reveal>
            <div className="mb-6">
              <Eyebrow n="02">The frameworks</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">Organized by the job they do</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                I group frameworks by function, not by author, so the path
                from research to product is direct. Each carries an evidence
                tier, so a system can weight its recommendations and label
                them honestly. A framework can be well evidenced and still not
                be buildable yet, so I keep a few on hold until the platform
                can support them.
              </p>
              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {TIERS.map((t) => (
                  <div key={t.tier} className="flex items-start gap-3">
                    <dt><TierChip tier={t.tier} /></dt>
                    <dd className="text-sm text-ink-light">{t.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="mb-16 space-y-10">
            {GROUPS.map((g, gi) => (
              <Reveal key={g.name}>
                <div className="border border-border bg-surface p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
                    Group {gi + 1}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-ink">{g.name}</h3>
                  <p className="mt-1 text-sm text-muted">{g.job}</p>
                  <ul className="mt-6 space-y-5">
                    {g.items.map((it) => (
                      <li key={it.name} className="border-t border-border pt-4">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-semibold text-ink">{it.name}</span>
                          <span className="text-xs text-muted">{it.source}</span>
                          <TierChip tier={it.tier} />
                        </div>
                        <p className="mt-2 text-[15px] leading-relaxed text-ink-light">{it.rule}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <p className="text-[15px] leading-relaxed text-ink-light">
                <span className="font-semibold text-ink">Program level, run separately.</span>{" "}
                Learning Forward&rsquo;s Standards for Professional Learning
                (sustained, job-embedded, results-oriented) are an audit of the
                whole program, kept out of module scoring.
              </p>
            </Reveal>
          </div>

          {/* Backward design */}
          <Reveal>
            <div className="mb-16">
              <Eyebrow n="03">Build order</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">Backward design, with one correction</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                The frameworks say what good looks like. Backward design gives
                the build order, which is the reverse of how a learner meets
                the module. The upper links fan out, one to many. Only the
                last link is one to one: content isn&rsquo;t written for a topic
                and then assessed. It&rsquo;s written for a specific question
                that proves a specific objective.
              </p>
              <ol className="mt-8 space-y-0">
                {BACKWARD.map((b, i) => (
                  <li key={b.level}>
                    <div className="flex items-baseline gap-4 border border-border bg-background px-5 py-4">
                      <span className="text-xs font-semibold text-cobalt">{i + 1}</span>
                      <span className="font-semibold text-ink">{b.level}</span>
                      <span className="text-sm text-muted">{b.note}</span>
                    </div>
                    {b.link && (
                      <p className={`py-2 pl-12 text-[11px] font-semibold uppercase tracking-wider ${b.link === "one to one" ? "text-terra" : "text-muted"}`}>
                        {b.link === "one to one" ? "↓ one to one" : "↓ fans out"}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[17px] leading-[1.8] text-ink-light">
                Read downward, the chain is the build order. Read upward, it&rsquo;s
                the alignment check: every piece of content should trace back
                to an objective, and anything that can&rsquo;t is orphaned and
                gets cut.
              </p>
            </div>
          </Reveal>

          {/* Bloom's */}
          <Reveal>
            <div className="mb-16">
              <Eyebrow n="04">Interactions</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">Bloom&rsquo;s level bounds the activity</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                The evidence a lesson needs picks the activity. This map then
                checks that the activity can carry the level, so it validates
                choices rather than making them. A module that sits mostly at
                Remember has an alignment problem, however well each item is
                written.
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <caption className="sr-only">Bloom&rsquo;s levels mapped to activities and a target mix per module</caption>
                  <thead>
                    <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted">
                      <th scope="col" className="py-2 pr-4 font-semibold">Level</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Learner does</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Activities that fit</th>
                      <th scope="col" className="py-2 pr-4 font-semibold">Avoid</th>
                      <th scope="col" className="py-2 text-right font-semibold">Target mix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BLOOMS.map((b) => (
                      <tr key={b.level} className="border-b border-border align-top text-ink-light">
                        <th scope="row" className="py-3 pr-4 font-semibold text-ink">{b.level}</th>
                        <td className="py-3 pr-4">{b.action}</td>
                        <td className="py-3 pr-4">{b.fits}</td>
                        <td className="py-3 pr-4">{b.avoid}</td>
                        <td className="py-3 text-right tabular-nums">{b.mix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Module */}
          <Reveal>
            <div className="mb-16">
              <Eyebrow n="05">Module template</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">Seven sections, from Gagn&eacute;&rsquo;s nine events</h2>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {MODULE.map((m, i) => (
                  <li key={m.section} className="border border-border bg-background p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-semibold text-ink">
                        <span className="mr-2 text-cobalt">{i + 1}</span>
                        {m.section}
                      </p>
                      <span className="text-xs text-muted">{m.screens} screens</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-light">{m.purpose}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Levers and weights */}
          <Reveal>
            <div className="mb-16">
              <Eyebrow n="06">Improving a course</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">Four levers, weighted by evidence</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                The groups diagnose what&rsquo;s missing, and the levers fix
                it. When there&rsquo;s more to fix than time allows, I weight
                outcomes by how strong the evidence behind them is.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {LEVERS.map((l, i) => (
                  <div key={l.name} className="border border-border bg-surface p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt">Lever {i + 1}</p>
                    <p className="mt-1 font-semibold text-ink">{l.name}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-light marker:text-cobalt">
                      {l.actions.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-4">
                {WEIGHTS.map((w) => (
                  <div key={w.label}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-semibold text-ink">{w.label}</span>
                      <span className="font-semibold tabular-nums text-cobalt">{w.pct}%</span>
                    </div>
                    <div className="mt-1 h-3 w-full bg-surface" aria-hidden="true">
                      <div className="h-3 bg-cobalt" style={{ width: `${w.pct}%` }} />
                    </div>
                    <p className="mt-1 text-sm text-muted">{w.note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-ink-light">
                Guardrails stay outside the weighting as a pass/fail gate, and
                satisfaction scores are reported but never count as learning.
                Self-reported confidence needs anchoring to something observable,
                or it turns into a smile sheet.
              </p>
            </div>
          </Reveal>

          {/* In practice */}
          <Reveal>
            <div className="mb-16 border-l-2 border-cobalt bg-cobalt-light p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink">Where this shows up</h2>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink-light">
                These rules are what the AI coaches in{" "}
                <Link href="/experience/content-studio" className="text-cobalt underline underline-offset-4 hover:text-ink">
                  Content Studio
                </Link>{" "}
                check a draft against, which lets every suggestion name the
                principle behind it. They also explain why{" "}
                <Link href="/experience/rise-course-builder" className="text-cobalt underline underline-offset-4 hover:text-ink">
                  Rise Course Builder
                </Link>{" "}
                moves approved content without rewriting a word.
              </p>
            </div>
          </Reveal>

          {/* References */}
          <Reveal>
            <div className="mb-12">
              <Eyebrow n="07">Sources</Eyebrow>
              <h2 className="text-2xl font-semibold text-ink">Key references</h2>
              <ul className="mt-6 space-y-2 text-sm leading-relaxed text-ink-light">
                {REFERENCES.map((r) => (
                  <li key={r} className="pl-6 -indent-6">{r}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Learning design", "Evidence-based", "AI-ready rules"].map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </div>
          </Reveal>

          <hr className="rule mb-10" />
          <div className="flex gap-4">
            <Button href="/experience" variant="secondary">
              Case Studies
            </Button>
            <Button href="/contact">Get In Touch</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
