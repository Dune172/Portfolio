import { CaseStudy } from "./types";

export const riseCourseBuilder: CaseStudy = {
  slug: "rise-course-builder",
  title: "Rise Course Builder: Word Storyboards to Rise 360 Lessons, Word for Word",
  category: "Automation",
  description:
    "A Chrome extension that builds Rise 360 lessons straight from Word storyboards, with no AI rewriting and a check that every word made it in. In its first month it built 55 courses and saved $8,958.",
  cardSubtitle:
    "Chrome extension that builds Rise 360 lessons from Word storyboards and proves no words were lost.",
  heroMetric: {
    value: "$8,958",
    label: "Saved in one month",
  },
  challenge:
    "Writers deliver courses as Word storyboards, in three different formats, and a developer rebuilt each one in Rise 360 by hand, block by block. It was slow, and copy-and-paste is where words go missing.",
  solution:
    "I built a Chrome extension that reads all three formats and builds each lesson in Rise directly. One rule shaped it: the tool can change structure, never wording, so there's no AI in the build. Before building, it confirms every word in the files is in the preview. After building, it reads back what Rise saved and lists any block that differs from the storyboard. Every edge case the team reported became a test fixture.",
  results: {
    metrics: [
      { value: "224 hrs", label: "Developer time saved in one month" },
      { value: "66%", label: "Lower cost than building by hand" },
      { value: "~$107K", label: "Yearly savings if the pace holds" },
    ],
    narrative:
      "In its first month the tool built 55 courses for $4,622, against an estimated $13,580 by hand. 51 of the 55 came in under the by-hand estimate, and the savings are largest on advanced builds. The developer's job shifted from retyping to reviewing a report.",
  },
  videos: [
    {
      src: "/media/rise-course-builder-demo.mp4",
      poster: "/media/rise-course-builder-demo-poster.jpg",
      width: 1280,
      height: 652,
      title: "Rise Course Builder demo",
      caption: "A 10-lesson course going from Word manuscript to Rise. Silent; the build is sped up 4×.",
      description:
        "An empty Rise 360 course is open, with Rise Course Builder in the browser's side panel. The developer keeps the course's theme and adds one Word manuscript. The panel previews the build: each lesson with its word count, block count and a green bar per block, plus a confirmation that every word in the file is in the preview. The developer starts the build. Rise renames the course from the manuscript, then creates each lesson in turn and fills it block by block (headings, paragraphs, bulleted lists and images) while the side panel shows which lesson and block it is on and how long is left.",
      after: "solution",
    },
  ],
  relatedPosts: ["structure-never-wording-automating-learning-content", "rise-360-from-word-storyboards"],
  publishedAt: "2026-11-12",
  updatedAt: "2026-12-07",
};
