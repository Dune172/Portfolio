export const HOME_INTRO =
  "Workflow mapping, automation, and the learning that makes it stick. I find the mechanical work in a team’s process, build the tools that take it over, and design the rollout so people keep using them — from LLM copilots across three teams to a production platform that cut course build time 60%.";

export const HOME_METRICS = [
  { value: "60%", label: "Faster course production" },
  { value: "$200K+", label: "Annual savings delivered" },
  { value: "3", label: "Team AI copilot rollouts" },
];

export type SideProjectId = "merit-games" | "summit-percussion" | "d2r-randomizer";

export const SIDE_PROJECTS: { id: SideProjectId; name: string; copy: string; href: string }[] = [
  {
    id: "merit-games",
    name: "Merit Games",
    copy: "Designing the systems and player-facing rules for a tabletop studio — the same product instincts, applied to cardboard and dice.",
    href: "https://linktr.ee/meritgames",
  },
  {
    id: "summit-percussion",
    name: "Summit Percussion Scholarship",
    copy: "A 501(c)(3) I founded, fund, and run — helping Nebo School District percussionists pay their DCI tuition.",
    href: "https://nebopercussion.com/summit-percussion-scholarship/",
  },
  {
    id: "d2r-randomizer",
    name: "D2R Randomizer",
    copy: "A from-scratch randomizer and modding toolkit for Diablo II: Resurrected — a reverse-engineering and tooling project I ship for fun.",
    href: "https://d2rrandomizer.com",
  },
];
