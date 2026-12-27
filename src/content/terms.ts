import { SITE } from "@/lib/constants";

export const TERMS_UPDATED = "2026-12-27";

/** Blocks in the same format as a blog post (see PostBody). */
export const TERMS: string[] = [
  "These terms explain how you can use andrewmswan.com, my personal portfolio and blog.",
  "## Using what’s here",
  "Unless a page or a project’s own license says otherwise, the writing, images, videos and code samples on this site are mine and are protected by copyright. You’re welcome to link to any page and to quote short passages with credit and a link. Please ask me before you republish a whole page or use the content commercially.",
  "## AI tools and agents",
  "Search engines may index this site, and AI assistants may read its pages to answer someone’s question. Please link back to the page you used. I don’t give permission to use the content to train or fine-tune AI models. The site’s [robots.txt](/robots.txt) says the same thing in a form software can read.",
  "## Names and logos",
  "Company names, product names and logos belong to their owners. They’re here to describe my work and don’t mean those companies endorse this site. The opinions are my own, not my employer’s.",
  "## No warranty",
  "I try to keep the site accurate, but it’s provided as is, without warranties of any kind. The posts describe what worked for me and aren’t professional advice for your situation. To the extent the law allows, I’m not liable for any loss that comes from using the site.",
  "## Your privacy",
  "The site has no sign-up, and I don’t run analytics or ad trackers. If you email me, I use your message only to reply. If you play the Three Banners playtest and agree when the game asks, it sends your match results and survey answers to this site without your name, and I use them to improve the game. My web host also keeps standard server logs.",
  "## Links to other sites",
  "Some pages link to sites I don’t run. I’m not responsible for their content or how they handle your data.",
  "## Changes and questions",
  `I may update these terms, and the date at the top shows when I last did. Questions are welcome at [${SITE.email}](mailto:${SITE.email}).`,
];
