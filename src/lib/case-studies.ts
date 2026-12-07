import { tagforce } from "@/content/case-studies/tagforce";
import { llmCopilots } from "@/content/case-studies/llm-copilots";
import { riseCourseBuilder } from "@/content/case-studies/rise-course-builder";
import { storylinePipeline } from "@/content/case-studies/storyline-pipeline";
import { contentStudio } from "@/content/case-studies/content-studio";
import { thrivePilotReview } from "@/content/case-studies/thrive-pilot-review";
import { aiAdoptionExplainers } from "@/content/case-studies/ai-adoption-explainers";
import type { CaseStudy } from "@/content/case-studies/types";

/** Ordered by strength of evidence; the first four are featured on the home page. */
const caseStudies: CaseStudy[] = [
  riseCourseBuilder,
  tagforce,
  llmCopilots,
  aiAdoptionExplainers,
  thrivePilotReview,
  contentStudio,
  storylinePipeline,
];

export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.slice(0, 4);
}
