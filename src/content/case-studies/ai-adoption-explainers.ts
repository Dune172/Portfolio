import { CaseStudy } from "./types";

export const aiAdoptionExplainers: CaseStudy = {
  slug: "ai-adoption-explainers",
  title: "AI Adoption Explainers: Four Short Videos on Using AI Responsibly at Work",
  category: "AI Enablement",
  description:
    "Four silent, diagram-led explainer videos for bank employees. They cover which AI tools are approved, how AI changes the work, why accountability stays with people, and when to raise a concern.",
  cardSubtitle:
    "Four motion-graphic explainers, one idea each, built to work with the sound off.",
  heroMetric: {
    value: "4 min",
    label: "Four ideas, one per video",
  },
  challenge:
    "AI training for employees in a regulated industry tends to go wrong in one of two ways. It's either a policy document nobody reads, or an enthusiastic demo of what AI can do that skips what employees are actually allowed to do. Staff at a bank needed a few ideas they could act on: which tools are safe to use with customer data, what changes in their own role, where they stay accountable, and what to do when something looks wrong. The material also had to work anywhere: in an LMS, in a team meeting, or on a muted screen in an open office.",
  approach:
    "I gave each video one idea and kept it short: the four run from 38 to 84 seconds. Instead of footage or a presenter, each video builds a single diagram piece by piece, so the last frame works as a summary of the whole video. All four use the same visual language: AI in amber, people in blue, green and red for approved and not approved, and a flag for anything worth raising. They are silent, and the on-screen text carries the message, so they need no narration and work with the sound off. The examples come from banking work (fraud detection, document processing, a customer who keeps the same banker for ten years), so the ideas land in work the audience already knows.",
  solution:
    "Tool approval shows why approved tools differ from public ones: what the approval process checks, and why customer data belongs only in approved tools. How AI changes work splits tasks between AI and people. Raising concerns turns “AI expert” into “effective observer”: notice what seems off, then report it. Human accountability explains why responsibility, and the customer's trust, can't be handed to a model. Each video's text description is under it.",
  results: {
    metrics: [
      { value: "4", label: "Videos, one idea each" },
      { value: "< 90 s", label: "Running time of each" },
      { value: "0", label: "Words of narration needed" },
    ],
    narrative:
      "The four videos work as a short sequence or on their own, and because each ends on a summary diagram, the last frame doubles as a job aid. Leaving out narration keeps them easy to maintain: when a policy changes, a label in a diagram changes, and there's no voiceover to record again.",
  },
  reflection:
    "Working without narration made every idea fit in a diagram, and that was a useful test. If an idea about AI policy can't be shown in boxes, arrows and two colors, it probably isn't clear enough to train on yet.",
  videos: [
    {
      src: "/media/explainers/ai-tool-approval.mp4",
      poster: "/media/explainers/ai-tool-approval-poster.jpg",
      width: 1920,
      height: 1080,
      title: "Why approved tools matter",
      caption: "50 seconds, silent.",
      description:
        "A box labeled “AI tool” appears beside a list of institutional data: customer information, internal documents, transaction details and communications. Three tools appear, marked approved, rejected and pending. A checklist headed “The approval process evaluates” fills in one line at a time: how the tool stores data, whether your inputs train the AI, what security controls are in place, vendor contractual data commitments, and compliance risk under banking regulations. A second column for a public AI tool stays unchecked on every line, and the video ends on “Not appropriate for work use.”",
      after: "solution",
    },
    {
      src: "/media/explainers/ai-changing-work.mp4",
      poster: "/media/explainers/ai-changing-work-poster.jpg",
      width: 1920,
      height: 1080,
      title: "How AI changes the work",
      caption: "38 seconds, silent.",
      description:
        "A row of task blocks splits into two groups, one labeled AI and one labeled Human. Two examples then fill a table. In fraud detection, AI handles the volume of transactions and people handle edge cases and escalations. In document processing, AI extracts and summarizes, and people decide what it means for this customer.",
      after: "solution",
    },
    {
      src: "/media/explainers/ai-raising-concerns.mp4",
      poster: "/media/explainers/ai-raising-concerns-poster.jpg",
      width: 1920,
      height: 1080,
      title: "Raising concerns",
      caption: "73 seconds, silent.",
      description:
        "“AI expert” is crossed out and “Effective observer” is checked, followed by a two-step flow: notice what seems off, then report it. A list headed “Things worth flagging” builds up: results that contradict what you know, recommendations inconsistent with your standards, a colleague putting customer data into a tool, outputs that create customer complaints, and any uncertainty about policy compliance. A reporting path runs from you to your supervisor to further review if needed. A final chart shows a threshold line, with flags raised by people at every level so problems are caught before they climb too high.",
      after: "solution",
    },
    {
      src: "/media/explainers/ai-human-accountability.mp4",
      poster: "/media/explainers/ai-human-accountability-poster.jpg",
      width: 1920,
      height: 1080,
      title: "Why accountability stays human",
      caption: "84 seconds, silent.",
      description:
        "“A serious problem” points to “Someone who can take responsibility.” A regulatory framework shows a human at every key point. Accountability can't rest on AI, but it can rest on the human professional, which is real value because it cannot be transferred. AI is crossed out next to “Being genuinely known and cared about,” and a timeline shows one customer seeing the same banker across ten years: data does not create trust, the relationship does. A comparison shows AI processing far more information about a customer, but only the human providing the experience of being known. A last chart shows human accountability mattering little for routine transactions and a great deal for significant decisions and difficult life moments.",
      after: "solution",
    },
  ],
  relatedPosts: ["ai-adoption-is-a-design-problem", "confidentiality-gate-for-ai-drafts"],
  publishedAt: "2026-12-07",
};
