import { CaseStudy } from "./types";

export const contentStudio: CaseStudy = {
  slug: "content-studio",
  title: "Content Studio: Designing AI Course Creation Around Coaches, Not Autopilot",
  category: "AI Product Design",
  description:
    "My design for an AI course-creation tool. A guided intake turns an expert's answers into objectives, lessons and quiz questions, and two AI coaches review the draft. A person confirms every step. It is being built from these designs.",
  cardSubtitle:
    "Workflow and UX design for an AI course-creation tool with a guided intake, a Writing Coach and a Design Coach.",
  heroMetric: {
    value: "5",
    label: "Confirmed steps from idea to blueprint",
  },
  challenge:
    "Writers drafted courses with AI, but a course still passed through six handoffs in a row: draft, edit, design review, copyedit, a manual rebuild in the authoring tool, and final QA. Learning-design feedback arrived after the writing was done, when it cost the most. Many courses are regulated, so some text has to stay word for word.",
  solution:
    "I designed the workflow around two roles instead of six handoffs. A short guided intake becomes a course blueprint in five confirmed steps: the course, its key terms, objectives, lessons and quiz questions. Each confirmed answer is saved as structured data, not left in a chat. In the editor, subject experts can lock mandated wording, and two coaches sit beside the draft. The Writing Coach helps tighten the AI draft. The Design Coach marks blocks red, amber or green, names the objective each flag affects, and offers a change the designer accepts or declines.",
  results: {
    metrics: [
      { value: "6 → 2", label: "Handoffs in a row, now two roles" },
      { value: "2", label: "AI coaches, each with a human sign-off" },
      { value: "5", label: "Confirmed blueprint steps" },
    ],
    narrative:
      "Content Studio is being built from these designs. Design reviews with the team set the next round of work, now on the build list: undo for any coach change, regenerating a suggestion instead of taking it whole, and word-count rules for regulated courses.",
  },
  relatedPosts: ["ai-adoption-is-a-design-problem"],
  publishedAt: "2026-12-07",
};
