export interface LeadershipItem {
  id: string;
  /** The kind of leadership, phrased the way job descriptions ask for it. */
  kind: string;
  where: string;
  role: string;
  metrics: { value: string; label: string }[];
  summary: string;
}

export const LEADERSHIP_INTRO =
  "I lead in four ways: a staff and students who count on me every season, organizations I built from nothing, teams I don’t manage but who adopt what I build, and operations designed to run without me.";

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: "team",
    kind: "Leading a team",
    where: "SHHS Marching Percussion",
    role: "Percussion Director",
    metrics: [
      { value: "3", label: "Staff led" },
      { value: "30–40", label: "Students, up from ~20" },
    ],
    summary:
      "For five years I’ve directed the program, a paid role leading a staff of three and teaching and managing 30–40 student performers each season. It had about 20 students when I started.",
  },
  {
    id: "build",
    kind: "Building from zero",
    where: "Summit Percussion Scholarship · Merit Games",
    role: "Founder",
    metrics: [
      { value: "501(c)(3)", label: "Nonprofit founded" },
      { value: "2", label: "Organizations started" },
    ],
    summary:
      "I founded, fund and run a scholarship that helps Nebo School District percussionists pay their DCI tuition, and formed Merit Games, a Utah LLC, to publish a cooperative card game.",
  },
  {
    id: "influence",
    kind: "Leading without authority",
    where: "Colibri Group",
    role: "Go-to for AI integration",
    metrics: [
      { value: "60–80", label: "People trained" },
      { value: "3", label: "Teams through an AI rollout" },
    ],
    summary:
      "I don’t have direct reports at Colibri. I’m the person teams come to for AI integration and technical questions, and the changes I lead get adopted because people trust the tools and the plan.",
  },
  {
    id: "operations",
    kind: "Making operations outlast me",
    where: "Ameritech College (now Joyce University)",
    role: "LMS Administrator",
    metrics: [
      { value: "2,000+", label: "Users supported" },
      { value: "5→2", label: "Days to onboard a student" },
    ],
    summary:
      "I ran an LMS for 2,000+ students and faculty and rebuilt how it was operated, so it no longer depended on one person.",
  },
];
