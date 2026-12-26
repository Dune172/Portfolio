export type CaseStudySection = "challenge" | "solution" | "results";

/**
 * A self-hosted video shown inside a case study. Videos on this site are
 * silent, so `description` is the text alternative for the video-only
 * content (WCAG 1.2.1) and is shown under the player.
 */
export interface CaseStudyVideo {
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  description: string;
  /** Which section the video follows. */
  after: CaseStudySection;
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  description: string;
  cardSubtitle?: string;
  heroMetric: {
    value: string;
    label: string;
  };
  /** The problem, in two or three sentences. */
  challenge: string;
  /** What I did, in one short paragraph. */
  solution: string;
  results: {
    metrics: Array<{
      value: string;
      label: string;
    }>;
    narrative: string;
  };
  videos?: CaseStudyVideo[];
  /** Blog post slugs to link from this page once they are published. */
  relatedPosts?: string[];
  publishedAt: string;
  /** Set when the text changes after publishing; feeds the sitemap and structured data. */
  updatedAt?: string;
}
