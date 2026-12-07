export function TagforceDiagram() {
  return (
    <figure className="my-10">
      <div className="border border-border bg-surface p-6 sm:p-8 overflow-x-auto">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt mb-6">
          Workflow Transformation
        </p>
        <div className="grid gap-6 sm:grid-cols-[1fr_auto_1fr] items-center min-w-[500px]">
          {/* Before */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-terra mb-3">Before TAGFORCE</p>
            {["Template setup", "Content assembly", "Format checks", "QA review", "Publishing"].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-stone-300 text-[10px] font-semibold text-stone-500">{i + 1}</span>
                <span className="text-sm text-ink-light">{step}</span>
                <span className="ml-auto text-[10px] text-terra font-medium">Manual</span>
              </div>
            ))}
            <div className="mt-3 border-t border-border pt-2">
              <span className="text-sm font-semibold text-terra">~40 hours / course</span>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden sm:flex flex-col items-center gap-1">
            <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="text-cobalt">
              <path d="M0 12h40m0 0l-8-8m8 8l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-cobalt">TAGFORCE</span>
          </div>

          {/* After */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-cobalt mb-3">After TAGFORCE</p>
            {[
              { step: "Template setup", auto: true },
              { step: "Content assembly", auto: true },
              { step: "Format checks", auto: true },
              { step: "QA review", auto: false },
              { step: "Publishing", auto: true },
            ].map(({ step, auto }, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center text-[10px] font-semibold ${auto ? "bg-cobalt text-white" : "border border-stone-300 text-stone-500"}`}>{i + 1}</span>
                <span className="text-sm text-ink-light">{step}</span>
                <span className={`ml-auto text-[10px] font-medium ${auto ? "text-cobalt" : "text-stone-500"}`}>{auto ? "Automated" : "Human"}</span>
              </div>
            ))}
            <div className="mt-3 border-t border-border pt-2">
              <span className="text-sm font-semibold text-cobalt">~16 hours / course</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-muted text-center">
        TAGFORCE automates 4 of 5 pipeline stages, preserving human judgment for QA review.
      </figcaption>
    </figure>
  );
}

export function LlmCopilotsDiagram() {
  return (
    <figure className="my-10">
      <div className="border border-border bg-surface p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt mb-6">
          Team-Specific AI Integration Map
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { team: "Design", tasks: ["Content drafting", "Template adaptation", "Style consistency"], gain: "45%" },
            { team: "QA", tasks: ["First-pass review", "Standards checking", "Regression detection"], gain: "60%" },
            { team: "Data", tasks: ["Query generation", "Report building", "Trend analysis"], gain: "30%" },
          ].map(({ team, tasks, gain }) => (
            <div key={team} className="border border-border bg-background p-5">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-ink">{team} Team</p>
                <span className="text-lg font-semibold text-terra" style={{ fontFamily: "var(--font-heading)" }}>{gain}</span>
              </div>
              <div className="mt-3 space-y-1.5">
                {tasks.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-xs text-ink-light">
                    <span className="h-px w-2 bg-cobalt" aria-hidden="true" />
                    {t}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <div className="h-1 flex-1 bg-cobalt/20 overflow-hidden">
                  <div className="h-full bg-cobalt" style={{ width: gain }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-muted text-center">
        Each team received tailored copilot integrations mapped to their specific workflows.
      </figcaption>
    </figure>
  );
}

export function WcagDiagram() {
  return (
    <figure className="my-10">
      <div className="border border-border bg-surface p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt mb-6">
          Three-Layer Accessibility Architecture
        </p>
        <div className="space-y-3">
          {[
            { layer: "01", title: "Standards Framework", desc: "WCAG AAA criteria translated into content-specific development guidelines", color: "bg-cobalt" },
            { layer: "02", title: "Automated Tooling", desc: "Pipeline-integrated checks catching violations before human review", color: "bg-terra" },
            { layer: "03", title: "Team Training", desc: "Mindset shift from compliance checkbox to inclusive design culture", color: "bg-ink" },
          ].map(({ layer, title, desc, color }) => (
            <div key={layer} className="flex gap-4 items-start">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center text-[11px] font-semibold text-white ${color}`}>
                {layer}
              </div>
              <div className="flex-1 border-b border-border pb-3">
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="mt-0.5 text-xs text-muted">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-cobalt">
            <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="text-xs text-muted">Layers compound: each one makes the next more effective</span>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-muted text-center">
        Accessibility embedded at every level — not bolted on at the end.
      </figcaption>
    </figure>
  );
}

export function LmsDiagram() {
  return (
    <figure className="my-10">
      <div className="border border-border bg-surface p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt mb-6">
          LMS Operations Overview
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { area: "User Management", items: ["Automated provisioning", "Role-based access", "Self-service onboarding"], users: "2,000+" },
            { area: "Content Delivery", items: ["Course organization", "Version control", "Completion tracking"], users: "45+ courses" },
            { area: "Reporting", items: ["Standardized dashboards", "Self-service data access", "Compliance reporting"], users: "Faculty + Admin" },
            { area: "System Health", items: ["Uptime monitoring", "Issue documentation", "Knowledge base"], users: "Zero downtime" },
          ].map(({ area, items, users }) => (
            <div key={area} className="border border-border bg-background p-4">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-ink">{area}</p>
                <span className="text-[10px] font-medium uppercase tracking-wider text-cobalt">{users}</span>
              </div>
              <div className="mt-2 space-y-1">
                {items.map((item) => (
                  <p key={item} className="text-xs text-muted flex items-center gap-1.5">
                    <span className="h-px w-2 bg-terra" aria-hidden="true" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-muted text-center">
        Four interconnected operational areas supporting 2,000+ learners in healthcare education.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Shared bits for the newer diagrams                                  */
/* ------------------------------------------------------------------ */

function DiagramFrame({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-10">
      <div className="border border-border bg-surface p-6 sm:p-8">
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
          {label}
        </p>
        {children}
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Rise Course Builder                                                 */
/* ------------------------------------------------------------------ */

export function RiseRoiDiagram() {
  const bars = [
    { label: "Estimated cost to build by hand", value: "$13,580 · 340 hrs", pct: 100, tone: "bg-stone-300" },
    { label: "Actual cost with Rise Course Builder", value: "$4,622 · 116 hrs", pct: 34, tone: "bg-cobalt" },
  ];
  const levels = [
    { level: "Standard builds", courses: 43, saved: "$2,617", cut: "47%" },
    { level: "Advanced builds", courses: 12, saved: "$6,341", cut: "79%" },
    { level: "All courses", courses: 55, saved: "$8,958", cut: "66%" },
  ];
  return (
    <DiagramFrame
      label="One month of builds"
      caption="Costs at $40/hr. The by-hand estimate is 1 developer hour per content hour, and 5× that for advanced builds. 51 of 55 courses came in under the estimate; the other 4 were short courses of an hour or less."
    >
      <div className="space-y-5">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
              <span className="font-semibold text-ink">{b.label}</span>
              <span className="tabular-nums text-ink-light">{b.value}</span>
            </div>
            <div className="mt-2 h-4 w-full bg-background" aria-hidden="true">
              <div className={`h-4 ${b.tone}`} style={{ width: `${b.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <table className="mt-8 w-full text-left text-sm">
        <caption className="sr-only">Savings by build level</caption>
        <thead>
          <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted">
            <th scope="col" className="py-2 font-semibold">Build level</th>
            <th scope="col" className="py-2 text-right font-semibold">Courses</th>
            <th scope="col" className="py-2 text-right font-semibold">Saved</th>
            <th scope="col" className="py-2 text-right font-semibold">Cost cut</th>
          </tr>
        </thead>
        <tbody>
          {levels.map((l, i) => (
            <tr
              key={l.level}
              className={i === levels.length - 1 ? "font-semibold text-ink" : "border-b border-border text-ink-light"}
            >
              <th scope="row" className="py-2 font-[inherit]">{l.level}</th>
              <td className="py-2 text-right tabular-nums">{l.courses}</td>
              <td className="py-2 text-right tabular-nums">{l.saved}</td>
              <td className="py-2 text-right tabular-nums">{l.cut}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DiagramFrame>
  );
}

export function RiseTimeSplitDiagram() {
  const parts = [
    { label: "Storyboard prep", min: 28, tone: "bg-stone-400" },
    { label: "Rise Course Builder run", min: 3, tone: "bg-charcoal" },
    { label: "Cleanup in Rise", min: 95, tone: "bg-cobalt" },
  ];
  const total = parts.reduce((n, p) => n + p.min, 0);
  return (
    <DiagramFrame
      label="About 2 hours per course"
      caption="Average developer time per course. Cleanup is three-quarters of it, so that's the next thing to improve."
    >
      <div className="flex h-5 w-full overflow-hidden" aria-hidden="true">
        {parts.map((p) => (
          <div key={p.label} className={p.tone} style={{ width: `${(p.min / total) * 100}%` }} />
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-light">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-2">
            <span className={`h-3 w-3 shrink-0 ${p.tone}`} aria-hidden="true" />
            {p.label}: <span className="font-semibold text-ink">{p.min} min</span>
          </li>
        ))}
      </ul>
    </DiagramFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Content Studio                                                      */
/* ------------------------------------------------------------------ */

function Step({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "ai" | "human" }) {
  const styles = {
    plain: "border-border bg-background text-ink-light",
    ai: "border-terra/40 bg-terra-light text-ink-light",
    human: "border-cobalt/40 bg-cobalt-light text-ink-light",
  }[tone];
  return <div className={`border px-3 py-2 text-sm leading-snug ${styles}`}>{children}</div>;
}

export function ContentStudioWorkflowDiagram() {
  const oldFlow = [
    "Writer drafts with AI",
    "Writer edits in Word",
    "Designer reviews",
    "QA copyedits",
    "Developer rebuilds it in the authoring tool",
    "Final QA",
  ];
  return (
    <DiagramFrame
      label="Old workflow vs. new"
      caption="The old workflow used AI for the first draft only. The new one puts an AI coach beside each role, and a person confirms every step."
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-terra">
        Before: six handoffs in a row
      </p>
      <ol className="grid gap-2 sm:grid-cols-3">
        {oldFlow.map((s, i) => (
          <li key={s} className="flex items-start gap-2">
            <span className="mt-2 text-[10px] font-semibold text-stone-500">{i + 1}</span>
            <div className="flex-1">
              <Step>{s}</Step>
            </div>
          </li>
        ))}
      </ol>

      <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-cobalt">
        After: two roles, each with a coach
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Writer or subject expert</p>
          <div className="space-y-2">
            <Step tone="human">Guided intake: objectives and quiz questions</Step>
            <Step tone="ai">AI drafts the content</Step>
            <Step tone="human">Writer checks and edits with the Writing Coach</Step>
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Learning designer</p>
          <div className="space-y-2">
            <Step tone="human">Designs and builds with the Design Coach, on brand and tone</Step>
            <Step tone="human">Subject expert approves the changes</Step>
            <Step>Export to the LMS or authoring tool</Step>
          </div>
        </div>
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 border border-terra/40 bg-terra-light" aria-hidden="true" /> AI does it
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-3 border border-cobalt/40 bg-cobalt-light" aria-hidden="true" /> A person does or confirms it
        </li>
      </ul>
    </DiagramFrame>
  );
}

export function GuidedCreationDiagram() {
  const steps = [
    { title: "Describe the course", ai: "Asks intake questions", person: "Answers in plain language" },
    { title: "Key terms and concepts", ai: "Pulls them from the answers", person: "Confirms the list" },
    { title: "Course objectives", ai: "Drafts objectives and behaviors", person: "Checks how and why learners will use them" },
    { title: "Lessons", ai: "Drafts lesson titles and objectives to fit the course length", person: "Confirms the outline" },
    { title: "Quiz questions", ai: "Writes questions for each lesson objective", person: "Reviews and approves them" },
  ];
  return (
    <DiagramFrame
      label="Guided course creation"
      caption="Every step ends with a person confirming the result. Confirmed answers are saved as structured fields, so later steps build on them, not on chat history."
    >
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={s.title} className="grid gap-2 sm:grid-cols-[150px_1fr_1fr] sm:items-stretch">
            <p className="text-sm font-semibold text-ink">
              <span className="mr-2 text-cobalt">{i + 1}</span>
              {s.title}
            </p>
            <Step tone="ai">{s.ai}</Step>
            <Step tone="human">{s.person}</Step>
          </li>
        ))}
      </ol>
    </DiagramFrame>
  );
}

export function DesignCoachDiagram() {
  const levers = [
    { name: "Improve clarity", actions: "Rewrite explanations for high-error objectives, add worked examples and short misconception busters" },
    { name: "Increase retrieval and practice", actions: "Low-stakes checks every few minutes, spaced retrieval in later modules, recall over recognition" },
    { name: "Strengthen alignment", actions: "Every assessment item maps to a taught objective; no surprise items" },
    { name: "Reduce friction", actions: "Shorter blocks, better chunking, micro-summaries, clearer navigation" },
  ];
  const weights = [
    { label: "Learning mastery", pct: 60 },
    { label: "Learning efficiency", pct: 25 },
    { label: "Readiness and confidence", pct: 15 },
  ];
  return (
    <DiagramFrame
      label="What the Design Coach checks"
      caption="Each suggestion names the objective or quiz item behind it, and the designer accepts or declines it. The coach weighs outcomes in the proportions shown."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {levers.map((l, i) => (
          <div key={l.name} className="border border-border bg-background p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt">Lever {i + 1}</p>
            <p className="mt-1 font-semibold text-ink">{l.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-light">{l.actions}</p>
          </div>
        ))}
      </div>
      <p className="mb-2 mt-8 text-xs font-semibold uppercase tracking-wider text-ink">Weighted outcomes</p>
      <div className="flex h-8 w-full overflow-hidden text-xs font-semibold text-white">
        {weights.map((w, i) => (
          <div
            key={w.label}
            className={`flex items-center justify-center ${["bg-cobalt", "bg-cobalt-dark", "bg-terra"][i]}`}
            style={{ width: `${w.pct}%` }}
          >
            {w.pct}%
          </div>
        ))}
      </div>
      <ul className="mt-3 grid gap-1 text-sm text-ink-light sm:grid-cols-3">
        {weights.map((w) => (
          <li key={w.label}>
            {w.label}: <span className="font-semibold text-ink">{w.pct}%</span>
          </li>
        ))}
      </ul>
    </DiagramFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Thrive pilot review                                                 */
/* ------------------------------------------------------------------ */

export function ThriveFindingsDiagram() {
  const rows = [
    {
      finding: "Learners were asked to build things they had no use for. Builds felt like busy work.",
      fix: "Adaptive builds: one real goal per build, a way to test out, several routes that fit different workflows, and examples before an open chat.",
      status: "Recommended",
      acted: false,
    },
    {
      finding: "The course lived in its own platform, away from the LMS learners knew, with no single sign-on. Learners tabbed between the course and the AI tool all the time.",
      fix: "Proof of concept: run the course inside the AI tool, so learners practice where they learn.",
      status: "Became Thrive 2.0",
      acted: true,
    },
    {
      finding: "The outline labeled lessons \u201cConcept\u201d instead of by title.",
      fix: "Show each concept's title in the outline.",
      status: "Recommended",
      acted: false,
    },
  ];
  return (
    <DiagramFrame
      label="From pilot findings to recommendations"
      caption="Findings from the pilot of a five-module, roughly seven-hour course. The location problem could not be fixed with content edits, so it got a proof of concept."
    >
      <div className="hidden grid-cols-[1fr_1fr_120px] gap-4 border-b border-border pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted sm:grid">
        <span>Finding</span>
        <span>Recommendation</span>
        <span className="text-right">Outcome</span>
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.status + r.finding} className="grid gap-2 border-b border-border py-4 last:border-b-0 sm:grid-cols-[1fr_1fr_120px] sm:gap-4">
            <p className="text-sm leading-relaxed text-ink-light">{r.finding}</p>
            <p className="text-sm leading-relaxed text-ink">{r.fix}</p>
            <p className={`text-sm font-semibold sm:text-right ${r.acted ? "text-cobalt" : "text-muted"}`}>{r.status}</p>
          </li>
        ))}
      </ul>
    </DiagramFrame>
  );
}
