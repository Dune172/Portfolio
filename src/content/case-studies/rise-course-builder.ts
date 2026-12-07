import { CaseStudy } from "./types";

export const riseCourseBuilder: CaseStudy = {
  slug: "rise-course-builder",
  title: "Rise Course Builder: Word Storyboards to Rise 360 Lessons, Word for Word",
  category: "Automation",
  description:
    "A Chrome extension that builds Articulate Rise 360 lessons straight from a team's Word storyboards, with no AI rewriting and a check that proves every word made it into the course. In its first month it built 55 courses for $8,958 less than building them by hand.",
  cardSubtitle:
    "Chrome extension that reads three storyboard formats and builds Rise 360 lessons block by block, then compares every saved block with its source.",
  heroMetric: {
    value: "$8,958",
    label: "Saved in one month",
  },
  challenge:
    "Rise 360 is quick to author in and slow to fill. Our writers deliver courses as Word storyboards, and a developer then rebuilds each one in Rise by hand: create the block, paste the text, set the type, fix the formatting, repeat for every block of every lesson. It is copy-and-paste work, and copy-and-paste is where words go missing. The storyboards also arrive in more than one shape: tagged storyboards, block-type templates and finished course manuscripts styled only with Word headings. A generic converter would flatten that variety or quietly drop whatever it couldn't classify. The team didn't need text generated. It needed the text it already had moved into Rise intact.",
  approach:
    "I set one rule before writing any code: the tool can change structure, never wording. That rule shaped everything else. There is no AI step, nothing leaves the browser, and every build is checked against its source. I collected real storyboards from the team as test fixtures and wrote a parser for each format, then treated every edge case the team reported as a new fixture rather than a one-off fix: hyphens, Word bullets, merged tables, italic subheadings, statute text sitting next to knowledge checks, video links that should become embeds. Before each release, the new parser is compared against the previous version on every fixture, and every difference has to be intended.",
  solution:
    "Rise Course Builder runs in Chrome's side panel next to the Rise course. You pick a brand theme and your Word files (one lesson per file), and it shows a preview first: block counts, plus a word check that says whether every word in the files appears somewhere in what will be built. Blocks it can't build as their own type are marked red and go in as paragraphs, so nothing is lost; blocks worth a second look are marked amber. Optional switches split long manuscript lessons at headings (about 900–1,400 words each) or combine very short ones, without changing or dropping text. After the build, it reads back what Rise saved and lists every block that differs from the storyboard.",
  results: {
    metrics: [
      { value: "224 hrs", label: "Development time saved in one month" },
      { value: "66%", label: "Lower cost than building by hand" },
      { value: "~$107K", label: "Yearly savings if the pace holds" },
    ],
    narrative:
      "In one month, 55 courses were built with the tool for $4,622, against an estimated $13,580 to build them by hand: $8,958 and 224 developer hours saved, or about $163 per course. At the same pace that projects to roughly $107K and 2,700 hours a year. The savings are biggest on advanced builds, which take about five times as long by hand, and 51 of the 55 courses came in under the by-hand estimate. The other four were short courses of an hour or less, where setup time outweighs the build. Tracking where the time goes also shows what to fix next: the tool's own run takes about 3 minutes, while cleanup in Rise takes about 95 of the roughly 2 hours per course. Day to day, the developer's job has shifted from retyping to reviewing a report. Because the tool proves what it did, the word check and the post-build comparison point straight at the few blocks that need a human.",
  },
  reflection:
    "The most useful design decision was the one that sounds least ambitious: no AI in the build path. It also makes the tool easy to trust, because it can show that it hasn't changed anything, and the team's feedback rounds turned into new test fixtures rather than debates about the output. AI earns its place in course production when it drafts or reviews. When the job is moving approved content from one system to another, the win is a deterministic tool with a receipt.",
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
};
