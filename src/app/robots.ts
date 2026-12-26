import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // https://contentsignals.org: fine to index and to use in answers, not to train on.
      // The Terms page (src/content/terms.ts) says the same thing, so change both together.
      other: { "Content-Signal": "search=yes, ai-input=yes, ai-train=no" },
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
