export const SITE = {
  name: "Andrew Swan",
  tagline: "AI Enablement & Learning Ops",
  title: "Andrew Swan — AI Enablement & Learning Operations",
  description:
    "AI enablement and learning operations lead. I map how teams actually work, automate the mechanical parts with AI and custom tooling, and design the training that makes adoption stick: 60% faster course production, $200K+ in annual savings, and LLM copilots rolled out across three teams.",
  url: "https://andrewmswan.com",
  email: "andrewmswan@gmail.com",
  linkedin: "https://www.linkedin.com/in/andrew-swan-ab6265104/",
  location: "Spanish Fork, Utah",
} as const;

export const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SKILLS = {
  ai: {
    title: "AI Enablement & Automation",
    items: [
      "Workflow Mapping",
      "LLM Integration",
      "Prompt Engineering & Governance",
      "Human-in-the-Loop Review",
      "AI Change Management",
      "Browser Automation (Chrome Extensions)",
      "Desktop UI Automation (Python)",
    ],
  },
  strategy: {
    title: "Learning Design",
    items: [
      "Needs Assessment",
      "Backward Design",
      "Assessment Design",
      "Universal Design for Learning",
      "Learning Analytics (xAPI, LRS)",
      "Kirkpatrick & LTEM",
      "Video & Motion Graphics",
    ],
  },
  technology: {
    title: "Technology",
    items: [
      "JavaScript, TypeScript & Python",
      "Next.js & React",
      "xAPI, SCORM & cmi5",
      "Accessibility (WCAG 2.1 AAA criteria, 2.2 AA)",
      "Articulate Storyline & Rise",
      "LMS Administration",
      "Git",
    ],
  },
} as const;

export type ExperienceHighlight = string | { text: string; href: string };

export interface ExperienceEntry {
  role: string;
  officialTitle?: string;
  company: string;
  location: string;
  period: string;
  highlights: ExperienceHighlight[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Learning Technology Architect",
    officialTitle: "Senior Course Developer",
    company: "Colibri Group",
    location: "Remote",
    period: "2021 \u2013 Present",
    highlights: [
      {
        text: "Built TAGFORCE, a JavaScript and Python automation platform: 60% faster course production and $200K+ saved a year.",
        href: "/experience/tagforce-automation-platform",
      },
      {
        text: "Built Rise Course Builder, a Chrome extension that builds Rise 360 courses from Word storyboards, word for word. First month: 55 courses, $8,958 saved.",
        href: "/experience/rise-course-builder",
      },
      {
        text: "Led the rollout of LLM copilots to Design, QA and Data teams, with 30–60% efficiency gains reported by their managers. Trained 60–80 people.",
        href: "/experience/llm-copilot-integration",
      },
      {
        text: "Reviewed the pilot of Thrive, an AI-skills course, and built the proof of concept that became Thrive 2.0.",
        href: "/experience/thrive-pilot-review",
      },
      {
        text: "Designed Content Studio, an AI course-creation tool with a guided intake and two AI coaches. Now being built.",
        href: "/experience/content-studio",
      },
      {
        text: "Made four silent explainer videos on using AI responsibly at work.",
        href: "/experience/ai-adoption-explainers",
      },
      {
        text: "Built a Python pipeline that drives Storyline 360 from Word storyboard to narrated course, behind a human sign-off.",
        href: "/experience/storyline-build-pipeline",
      },
      "Made WCAG 2.1 AAA criteria part of the design process across 45+ courses.",
    ],
  },
  {
    role: "Percussion Director",
    company: "SHHS Marching Percussion",
    location: "Utah",
    period: "2021 \u2013 Present",
    highlights: [
      "Lead a staff of three and 30–40 student performers each season, up from about 20 students five years ago.",
    ],
  },
  {
    role: "Instructional Designer & LMS Administrator",
    company: "Ameritech College (now Joyce University)",
    location: "Remote",
    period: "2020 \u2013 2021",
    highlights: [
      "Ran an LMS for 2,000+ users and rebuilt its admin workflows, reporting and onboarding.",
    ],
  },
  {
    role: "Accountant",
    company: "The VOID",
    location: "Lindon, Utah",
    period: "2016 \u2013 2019",
    highlights: [
      "Built ROI models and audit workflows for a multi-location entertainment business.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "MEd in Instructional Design",
    school: "Western Governors University",
    period: "2019 \u2013 2020",
  },
  {
    degree: "BSc in Accounting",
    school: "Utah Valley University",
    period: "2014 \u2013 2018",
  },
] as const;
