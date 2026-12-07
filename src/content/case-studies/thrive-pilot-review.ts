import { CaseStudy } from "./types";

export const thrivePilotReview: CaseStudy = {
  slug: "thrive-pilot-review",
  title: "Thrive Pilot Review: Moving an AI Course Into the AI Tool",
  category: "AI Enablement",
  description:
    "I reviewed the pilot of Thrive, a hands-on course that teaches professionals to work with AI. I found two problems that content edits couldn't fix, and proposed a proof of concept that runs the course inside the AI tool itself. That proposal became Thrive 2.0.",
  cardSubtitle:
    "Pilot review of an AI-skills course: findings, recommendations, and a proof of concept that became Thrive 2.0.",
  heroMetric: {
    value: "1",
    label: "Place to learn and practice, not two",
  },
  challenge:
    "Thrive teaches professionals to work with AI in five modules and about seven hours: Working Effectively With AI; Say It Once, but Say It Correctly; Work With Real Material; Plug It Into Your Workday; and Make It a System. Each module mixes short concept lessons with hands-on builds, a job aid, a knowledge check and a recap. The pilot was running, but the feedback said something wasn't working, and it wasn't clear whether the problem was the content, the activities or the platform.",
  approach:
    "I laid the pilot feedback out against the course outline on one board, so every comment sat next to the lesson it was about. Then I grouped the comments into problems and sorted them into two piles: problems a content edit could fix, and problems built into how the course was delivered. Two stood out. First, learners were asked to build things they had no use for, and they called it busy work. Second, Thrive lived in its own platform. It pulled learners away from the LMS they already used, there was no single sign-on, and every build meant switching back and forth between the course and the AI tool. That got especially confusing when a lesson asked them to set up new projects and chats in the AI tool. A smaller fix: the outline labeled lessons “Concept” instead of showing their titles.",
  solution:
    "For the builds, I recommended adaptive builds. Each build would serve one real goal and nothing more, with a way to test out, a few routes that fit different workflows, and worked examples first, opening up a free chat only when none of the examples apply. The delivery problem was bigger, and no content edit could fix it, so I built a proof of concept that ran the course inside the AI tool itself. Lessons arrive in the same window where the learner practices, each build happens right there with the AI they're learning to use, and the learner moves on when the step is done. There's nothing to sign in to and no second tab.",
  results: {
    metrics: [
      { value: "5", label: "Modules reviewed, about 7 hours" },
      { value: "2", label: "Structural problems found" },
      { value: "2.0", label: "Proof of concept became Thrive 2.0" },
    ],
    narrative:
      "The proof of concept was adopted as the direction for Thrive 2.0, which now delivers the course inside the AI tool. It removes the two biggest sources of friction in the pilot: leaving a familiar platform, and switching between the course and the tool. The adaptive-build and outline recommendations went to the team as part of the same review.",
  },
  reflection:
    "The most useful finding was the one no content edit could fix. It's tempting to answer pilot feedback by rewriting lessons, but these learners weren't struggling with the ideas. They were struggling with where the ideas lived. When the subject is a tool, the best place to learn it is inside the tool, where every lesson turns straight into practice.",
  relatedPosts: ["ai-adoption-is-a-design-problem", "measuring-ai-adoption-manager-reported-gains"],
  publishedAt: "2026-12-07",
};
