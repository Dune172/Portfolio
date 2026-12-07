import { CaseStudy } from "./types";

export const thrivePilotReview: CaseStudy = {
  slug: "thrive-pilot-review",
  title: "Thrive Pilot Review: Moving an AI Course Into the AI Tool",
  category: "AI Enablement",
  description:
    "I reviewed the pilot of Thrive, a hands-on course that teaches professionals to work with AI, and built a proof of concept that runs the course inside the AI tool itself. It became Thrive 2.0.",
  cardSubtitle:
    "Pilot review of an AI-skills course, and a proof of concept that became Thrive 2.0.",
  heroMetric: {
    value: "1",
    label: "Place to learn and practice, not two",
  },
  challenge:
    "Thrive teaches professionals to work with AI in five modules and about seven hours. Pilot feedback said something wasn't working, and it wasn't clear whether the problem was the content, the activities or the platform.",
  solution:
    "I mapped every pilot comment to the lesson it was about and sorted the problems into content fixes and delivery problems. Two stood out. Learners called the builds busy work, and the course lived on its own platform, so every build meant switching between the course and the AI tool. I recommended adaptive builds tied to each learner's real goals, and built a proof of concept that runs the course inside the AI tool, so lessons and practice happen in the same window.",
  results: {
    metrics: [
      { value: "5", label: "Modules reviewed, about 7 hours" },
      { value: "2", label: "Structural problems found" },
      { value: "2.0", label: "Proof of concept became Thrive 2.0" },
    ],
    narrative:
      "The proof of concept became the direction for Thrive 2.0, which now delivers the course inside the AI tool. That removes the pilot's two biggest sources of friction: leaving a familiar platform, and switching between the course and the tool.",
  },
  relatedPosts: ["ai-adoption-is-a-design-problem", "measuring-ai-adoption-manager-reported-gains"],
  publishedAt: "2026-12-07",
};
