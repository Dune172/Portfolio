import { CaseStudy } from "./types";

export const thrivePlayer: CaseStudy = {
  slug: "thrive-player",
  title: "Thrive Player: A Course That Runs Inside Claude",
  category: "AI Product",
  description:
    "An MCP App pilot, built at Colibri Group, that runs a five-module course as interactive cards in a Claude chat. Claude coaches between the cards, reviews what learners build, and can’t see the grading criteria until it’s time to grade.",
  cardSubtitle:
    "MCP server and interactive cards that run a five-module course in a Claude chat, with Claude as coach and reviewer and the answer key held back by design.",
  heroMetric: {
    value: "5",
    label: "Modules running inside a Claude chat",
  },
  challenge:
    "Online courses and AI assistants usually live in separate windows. The learner reads about a skill in an LMS, switches to the assistant to try it, and the course never sees what happened. Moving the course into the assistant closes that gap and opens a new one: a model that helps freely is a poor examiner. If the grading criteria are in its context, it can coach to them, leak them, or wave work through. I wanted Claude to teach generously and still grade on the evidence.",
  approach:
    "I split the job by who should be able to do what. The cards own the course: readings, steps, progress and navigation, with the authored content. Claude owns the conversation: working through steps with the learner and giving feedback. The server owns the rules: what is unlocked, what counts as submitted, and when grading criteria may be revealed. Then I treated the split as something to test rather than something to hope for, writing checks that fail if a boundary is crossed.",
  solution:
    "Thrive Player is an MCP server with two tools. Claude sees one, for starting, continuing, recording a step and submitting work. The cards use the other, which Claude can’t see. Most builds end with the learner pasting in what they made (one is graded from the conversation itself), and the review takes two calls. The first saves nothing as a grade; it returns the criteria for that build only, and shows a card saying exactly what is being reviewed. The second records Claude’s verdict on each criterion (met, partly met or not met yet) with a sentence of feedback the learner can act on. A build passes when nothing is marked not met; otherwise the learner fixes what is flagged and submits again. The same server runs over stdio for Claude Desktop and over HTTP for claude.ai and the mobile apps.",
  results: {
    metrics: [
      { value: "2", label: "Tools, split by who may use them" },
      { value: "153", label: "Automated checks passing" },
      { value: "0", label: "Criteria shown before review" },
    ],
    narrative:
      "All five modules run end to end. A 153-check suite plays the whole course the way Claude and the cards do, over both transports, and fails if grading criteria reach a card or reach Claude before that build’s review. It also covers a failed submission followed by a pass, steps attempted out of order, and refused requests with the wrong key or host. The known gap is retries: once a first try has been reviewed, its criteria stay in that chat. It is also a pilot: one learner, local progress, no sign-in yet. The tests show the design holds; they don’t show that people learn more this way. That is the next thing to measure, starting with whether a first submission that falls short gets fixed on the second.",
  },
  reflection:
    "The interesting work wasn’t getting Claude to teach. It was deciding what Claude shouldn’t know yet. Teachers already understand this: you don’t hand out the answer key while you’re coaching. Writing that instinct into the tool boundary, where a test can check it, is more reliable than asking for it in a prompt.",
  relatedPosts: [
    "confidentiality-gate-for-ai-drafts",
    "ai-adoption-is-a-design-problem",
  ],
  publishedAt: "2026-12-01",
};
