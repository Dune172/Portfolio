/** The Approach page's prose. Links use the blog's inline syntax: [text](href). */
export const APPROACH = {
  intro:
    "Every framework I use has a job in the course and a rule for when it applies, so a designer can follow it and an AI tool can check against it.",
  layers: {
    heading: "The learning layer, with style on top",
    text: "How a course teaches is separate from how it looks and sounds. A brand can change the voice and the visuals. It can’t remove the worked example.",
  },
  groupsHeading: "Grouped by the job they do",
  backward: {
    heading: "Backward design, one to one",
    text: "A course objective fans out into lesson objectives. Each lesson objective gets the assessment questions that prove it, and the content is written for those questions, not the other way around.",
  },
  inUse: {
    heading: "Where this shows up",
    text: "These rules are what the AI coaches in [Content Studio](/experience/content-studio) check a draft against, so every suggestion can name the principle behind it.",
  },
};

export const FRAMEWORK_GROUPS: { name: string; job: string; frameworks: string }[] = [
  {
    name: "Objectives and structure",
    job: "what learners will do, and in what order",
    frameworks:
      "Mager's three-part objectives, revised Bloom's taxonomy, Biggs's constructive alignment, Gagné's nine events, Merrill's first principles",
  },
  {
    name: "Screen and load",
    job: "the rules for a single screen",
    frameworks: "Sweller's cognitive load theory, Mayer's multimedia principles, expertise reversal",
  },
  {
    name: "Practice and durability",
    job: "what makes learning stick",
    frameworks:
      "Retrieval practice, worked examples with fading, feedback that teaches (Hattie & Timperley), ICAP (Chi & Wylie)",
  },
  {
    name: "Learner and transfer",
    job: "why learners care, and whether it worked",
    frameworks: "Moore's action mapping, self-determination theory, Thalheimer's LTEM",
  },
  {
    name: "Floor and guardrails",
    job: "the minimum every course clears",
    frameworks: "WCAG 2.2, UDL and plain language; no learning styles and no learning pyramid",
  },
];
