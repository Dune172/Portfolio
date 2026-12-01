export const SITE = {
  name: "Andrew Swan",
  tagline: "AI Product Education",
  title: "Andrew Swan — AI Product Education",
  description:
    "I build AI tools and teach people to use them: a course that runs inside Claude, LLM copilots rolled out to three teams with 60–80 people trained, and a production platform that cut course build time 60%.",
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
    title: "AI Products & Enablement",
    description:
      "Finding the mechanical work in a workflow, automating it with guardrails people can see, and getting teams to keep using it.",
    items: [
      "MCP Servers & MCP Apps",
      "Claude (Anthropic SDK)",
      "Rubric-Based AI Grading",
      "AI Process Optimization",
      "Workflow Mapping",
      "LLM Integration",
      "Custom Copilot Architecture",
      "Prompt Engineering",
      "AI-Assisted QA",
      "AI-Assisted Assessment Generation",
      "Human-in-the-Loop Review Gates",
      "Automated Content Verification",
      "Desktop RPA (pywinauto / UI Automation)",
      "Browser Automation (Chrome Extensions)",
      "AI Strategy & Change Management",
      "AI Governance",
      "Evaluation Frameworks",
    ],
  },
  strategy: {
    title: "Learning Strategy & Design",
    description:
      "Assessing needs, architecting curricula, and measuring learning outcomes.",
    items: [
      "Needs Assessment",
      "Learning Analytics",
      "Curriculum Architecture",
      "ADDIE & SAM",
      "Agile Development",
      "Backward Design",
      "Universal Design for Learning",
      "Assessment Design",
      "Blended Learning Design",
      "Microlearning",
      "Kirkpatrick Levels 1\u20134",
      "Learning Impact Measurement",
    ],
  },
  technology: {
    title: "Technology & Development",
    description:
      "Building and optimizing the technical systems that deliver learning at scale.",
    items: [
      "JavaScript & Python",
      "Node.js",
      "HTML & CSS",
      "xAPI & SCORM",
      "LTI 1.3",
      "cmi5",
      "LRS (Learning Record Store)",
      "API Integration",
      "LMS Administration",
      "Custom Tool Development",
      "Automated Testing",
      "Playwright",
      "axe-core",
      "CI/CD",
      "WCAG 2.1 AAA / 2.2 AA",
      "Section 508",
      "Git",
    ],
  },
  leadership: {
    title: "Leadership & Operations",
    description:
      "Leading cross-functional initiatives and driving measurable business outcomes.",
    items: [
      "Stakeholder Management",
      "Cross-Functional Leadership",
      "Change Management",
      "Project Management",
      "Vendor Management",
      "ROI Measurement",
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
        text: "Built Thrive Player, an MCP App pilot that runs a five-module course inside a Claude chat. Claude coaches and reviews; the server withholds grading criteria until review, and a 153-check suite proves it.",
        href: "/experience/thrive-player",
      },
      {
        text: "Architected TAGFORCE, a custom JS/Python automation platform that reduced course production time by 60% and saves $200K+ annually. Adopted across multiple teams.",
        href: "/experience/tagforce-automation-platform",
      },
      {
        text: "Built Rise Course Builder, a Chrome extension that builds Articulate Rise 360 lessons straight from the team\u2019s Word storyboards. No AI rewriting: a word-by-word check proves nothing was dropped, and a report compares every saved block with its source.",
        href: "/experience/rise-course-builder",
      },
      {
        text: "Built a Python pipeline that drives Storyline 360 end to end (storyboard cleanup, slide build, text fill, AI narration and text timing) behind a human sign-off gate. Profiling the UI automation halved the time to build each slide.",
        href: "/experience/storyline-build-pipeline",
      },
      {
        text: "Led enterprise AI integration strategy: embedded custom LLM copilots in Design (45% gain), QA (60% gain), and Data (30% gain) teams, as reported by each team\u2019s project and product managers. Trained 60\u201380 people and drove change adoption and stakeholder alignment across all three.",
        href: "/experience/llm-copilot-integration",
      },
      "Worked on the rules that guide AI-assisted assessment generation.",
      {
        text: "Designed and implemented an accessibility framework that builds 45+ courses to WCAG 2.1 AAA criteria \u2014 shifting accessibility from end-stage QA to integrated design architecture. Zero post-launch accessibility complaints.",
        href: "/experience/wcag-accessibility-at-scale",
      },
      "Own the learning-technology roadmap and AI-governance framework for the content organization; lead architecture reviews with engineering, compliance, and business-unit L&D.",
    ],
  },
  {
    role: "Percussion Director",
    company: "SHHS Marching Percussion",
    location: "Utah",
    period: "2021 \u2013 Present",
    highlights: [
      "Lead a staff of three and teach and manage 30\u201340 student performers each season, in a paid role alongside my work at Colibri.",
      "Grew the program from about 20 students to 30\u201340 over five years.",
      "Design the ensemble\u2019s drill in Pyware 3D, set the section\u2019s instrumentation and wrote its bass drum tuning guide.",
    ],
  },
  {
    role: "Instructional Designer & LMS Administrator",
    company: "Ameritech College (now Joyce University)",
    location: "Remote",
    period: "2020 \u2013 2021",
    highlights: [
      {
        text: "Managed enterprise LMS operations serving 2,000+ users. Redesigned admin workflows, built standardized reporting dashboards, and streamlined user onboarding.",
        href: "/experience/enterprise-lms-administration",
      },
    ],
  },
  {
    role: "Accountant",
    company: "The VOID",
    location: "Lindon, Utah",
    period: "2016 \u2013 2019",
    highlights: [
      "Built ROI models and audit workflows for a multi-location immersive-entertainment operation \u2014 the cost-per-experience framework I developed there directly informs my cost-per-learning-hour thinking today.",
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
