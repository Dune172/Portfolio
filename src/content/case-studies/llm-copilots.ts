import { CaseStudy } from "./types";

export const llmCopilots: CaseStudy = {
  slug: "llm-copilot-integration",
  title: "LLM Copilot Integration: AI Adoption Across Three Teams",
  category: "AI Integration",
  description:
    "I led the rollout of AI copilots to Design, QA and Data teams. Each team's managers reported efficiency gains: 60% for QA, 45% for Design and 30% for Data.",
  cardSubtitle:
    "Platform selection, prompt governance and training for copilots across three teams. Gains as reported by each team's managers.",
  heroMetric: {
    value: "60%",
    label: "Efficiency gain, highest team",
  },
  challenge:
    "AI use was ad hoc. Some people experimented on their own with mixed results, others were skeptical, and leadership wanted results it could measure.",
  solution:
    "I mapped each team's workflow and sorted its tasks three ways: leave to people, assist with a copilot, or automate. Then I led platform selection, set the prompt governance, matched copilots to each team's work (drafting for Design, first-pass review for QA, query and report help for Data) and trained 60–80 people. People stayed in charge of every quality decision.",
  results: {
    metrics: [
      { value: "60%", label: "Gain for QA" },
      { value: "3", label: "Teams adopted AI" },
      { value: "60–80", label: "People trained" },
    ],
    narrative:
      "Each team's project and product managers reported the gains: 60% for QA, 45% for Design and 30% for Data. The teams kept using the tools after the rollout.",
  },
  relatedPosts: ["measuring-ai-adoption-manager-reported-gains", "ai-adoption-is-a-design-problem", "confidentiality-gate-for-ai-drafts"],
  publishedAt: "2024-03-10",
  updatedAt: "2026-12-07",
};
