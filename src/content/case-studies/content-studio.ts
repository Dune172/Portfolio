import { CaseStudy } from "./types";

export const contentStudio: CaseStudy = {
  slug: "content-studio",
  title: "Content Studio: Designing AI Course Creation Around Coaches, Not Autopilot",
  category: "AI Product Design",
  description:
    "A product design for AI-assisted course creation. A guided intake turns a subject expert's answers into objectives, lessons and quiz questions, and two AI coaches review the draft against learning-design principles and the brand. A person confirms every step. The design is now being built.",
  cardSubtitle:
    "Workflow and UX design for an AI course-creation tool with a guided intake, a Writing Coach and a Design Coach.",
  heroMetric: {
    value: "5",
    label: "Confirmed steps from idea to blueprint",
  },
  challenge:
    "Writers were already drafting courses with AI, but nothing else in the workflow had changed. A course still passed through six handoffs in a row: the writer drafted with AI, edited in Word, a designer reviewed it, QA copyedited it, a developer rebuilt it by hand in the authoring tool, and final QA checked it again. AI had sped up the first step and none of the others. Each handoff re-read the whole course, and learning-design feedback arrived after the writing was done, when it cost the most to act on. Many of the courses are regulated: a licensing board sets the credit hours, and some text has to stay word for word. A general-purpose chatbot couldn't be trusted with either.",
  approach:
    "I started by mapping the old workflow and the people in it, then designed around two roles instead of six handoffs: the writer or subject expert, and the learning designer. I set one rule for the AI: it drafts and advises, and a person confirms each step. Every confirmed answer is saved as a structured field (course type, objectives, lesson outline, quiz questions), so each step builds on decisions a person has approved, not on a long chat history. I wrote the intake spec myself. It asks what kind of course this is, what a learner should be able to do on the job that they can't do now (under what conditions, and how well), what the audience already knows, what is out of scope, which board and how many credit hours, and which content must stay word for word. The coaches' feedback comes from a written learning-design framework, so a suggestion can always name the principle behind it.",
  solution:
    "Content Studio opens on a dashboard set up by role. Subject experts see their own courses, and learning designers see every submitted course, which feeds the team's project board so a designer can pick it up. A new course starts with a short conversation that becomes a course blueprint in five confirmed steps: describe the course, then confirm the key terms, the course objectives, the lessons and the quiz questions. The number of knowledge checks ties to the final exam, so assessment is planned from the start. The lesson editor uses the block-based authoring designers already know. Subject experts can lock a block whose wording is mandated, and the brand's style and tone are applied from its settings. Beside the editor sit two coaches. The Writing Coach helps the writer check and tighten the AI draft. The Design Coach marks blocks red, amber or green, explains each flag by pointing at the lesson objective or quiz item it affects, and offers a specific change that the designer accepts or declines.",
  results: {
    metrics: [
      { value: "6 → 2", label: "Handoffs in a row, now two roles" },
      { value: "2", label: "AI coaches, each with a human sign-off" },
      { value: "4", label: "Design levers the coach checks" },
    ],
    narrative:
      "Content Studio is being built from these designs. Design reviews with the team turned up the next round of decisions, and those are on the build list now: undo for any change the coach makes, editing or regenerating a suggestion instead of taking it whole, a view of a block's original text, review notes for the subject expert, and word-count rules for regulated courses. The workflow also gives the team something it lacked before: one place where a course's objectives, lessons and questions are stored as data, not scattered across Word files and email.",
  },
  reflection:
    "The most important design decision was to make the AI's output structured and confirmed at every step. A blueprint built from approved objectives is something a designer can review in minutes; a chat transcript is not. The same idea shaped the coaches. A suggestion that says which objective or quiz question it serves is easy to accept or reject, while a silent rewrite asks people to trust the model. In regulated training that trust has to be earned one visible decision at a time.",
  relatedPosts: ["ai-adoption-is-a-design-problem"],
  publishedAt: "2026-12-07",
};
