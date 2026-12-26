import { CaseStudy } from "./types";

export const storylinePipeline: CaseStudy = {
  slug: "storyline-build-pipeline",
  title: "Storyline 360 Build Pipeline: From Word Storyboard to Narrated Course",
  category: "Automation",
  description:
    "A Python pipeline that builds Storyline 360 courses from Word storyboards by driving the app's own interface, with a human sign-off before anything builds.",
  cardSubtitle:
    "Desktop UI automation of Storyline 360 with a sign-off gate, structure checks and profiling that halved the time to build each slide.",
  heroMetric: {
    value: "2×",
    label: "Faster per-slide build after profiling",
  },
  challenge:
    "Storyline 360 has no API. Building a course from a Word storyboard takes hundreds of clicks: duplicate template slides, paste text and notes, import questions, generate a voiceover per slide, then time each paragraph to the narration by ear.",
  solution:
    "I built a Python pipeline that drives Storyline through Windows UI Automation. It cleans up the storyboard (structure only, never wording, enforced by a word check) and waits for a person to approve the cleanup report. Then it builds the slides, fills text and notes, generates captioned AI narration, and times each paragraph to the narration. Every UI action checks its result, and stops with a screenshot if something goes wrong.",
  results: {
    metrics: [
      { value: "2×", label: "Faster per-slide build" },
      { value: "20 runs", label: "Soak test, zero failures" },
      { value: "5 steps", label: "Storyboard to timed course" },
    ],
    narrative:
      "A 25-slide test course built end to end from its Word storyboard. Profiling showed the time went to UI lookups, not fixed waits. Switching to native UI Automation queries cut the time per slide from 27.6 to 13.6 seconds.",
  },
  relatedPosts: ["structure-never-wording-automating-learning-content", "automating-storyline-360-with-python"],
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-07",
};
