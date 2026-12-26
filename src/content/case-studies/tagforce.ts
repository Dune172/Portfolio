import { CaseStudy } from "./types";

export const tagforce: CaseStudy = {
  slug: "tagforce-automation-platform",
  title: "TAGFORCE: The Automation Platform That Ended Manual Course Production",
  category: "Automation",
  description:
    "A JavaScript and Python platform that automates the mechanical parts of course production. It cut development time by 60% and saves over $200K a year.",
  cardSubtitle:
    "JavaScript and Python platform that automates course builds, with SCORM and xAPI output.",
  heroMetric: {
    value: "$200K+",
    label: "Saved every year",
  },
  challenge:
    "Most courses followed a similar structure, yet every build started nearly from scratch: template setup, content assembly, formatting checks and publishing, all by hand.",
  solution:
    "I timed each phase of the production pipeline and found that about 60% of development time went to mechanical work. I built TAGFORCE to take it over: template generation, content assembly, formatting, QA pre-checks and publishing. I shipped it a module at a time, with the team's feedback on each one, so designers could spend their time on design decisions instead of the build.",
  results: {
    metrics: [
      { value: "60%", label: "Faster development" },
      { value: "$200K+", label: "Saved every year" },
      { value: "Multi-team", label: "Adoption" },
    ],
    narrative:
      "Course development time fell by 60%, saving over $200K a year in production costs. Several teams adopted it, and it became a core part of how courses are built.",
  },
  relatedPosts: ["why-learning-teams-need-automation", "structure-never-wording-automating-learning-content"],
  publishedAt: "2024-01-15",
  updatedAt: "2026-12-07",
};
