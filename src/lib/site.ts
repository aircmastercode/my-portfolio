// The page's structure, shared by the nav, the reading bar, the footer and the
// AI twin. Keep the order the same as the sections in `src/app/page.tsx`.

export type Section = {
  id: string;
  label: string;
  // What a visitor sees there. The AI twin is told this when it scrolls to the
  // section, so update it when the section's content changes.
  shows: string;
};

// Every section, top to bottom. The reading bar names the one on screen and
// the AI twin can scroll to any of them, so each id must exist on the page.
export const SECTIONS = [
  {
    id: "hero",
    label: "Top of the page",
    shows: "the headline, a card that steps through measured numbers, and a moving band of facts",
  },
  { id: "overview", label: "At a glance", shows: "the current role, the degree, and three headline numbers" },
  { id: "about", label: "About", shows: "a few paragraphs on how I work, a photo, and what I am known for" },
  {
    id: "approach",
    label: "How I think",
    shows: "one statement about engineering as a series of decisions, and the decision principles behind it",
  },
  {
    id: "experience",
    label: "Experience",
    shows: "the internships, newest first, each with what I did there and the tools I used",
  },
  { id: "timeline", label: "Timeline", shows: "every milestone from 2023 to now, grouped by year" },
  {
    id: "projects",
    label: "Selected work",
    shows: "a card for each project; opening one shows its details, its decision principle and its links",
  },
  {
    id: "skills",
    label: "Toolkit",
    shows: "skills grouped into languages, backend, databases and cloud, tools and testing, AI, and frontend",
  },
  { id: "activity", label: "Coding activity", shows: "a heatmap of a year of public activity on GitHub and LeetCode" },
  { id: "writing", label: "Writing", shows: "the articles published on Medium, and a short list of achievements" },
  { id: "testimonials", label: "Praise", shows: "a review from someone I worked for" },
  {
    id: "contact",
    label: "Contact",
    shows: "the button to set up a call, the resume download, and links to email, LinkedIn and GitHub",
  },
] as const satisfies readonly Section[];

// The links in the top nav and the footer.
export const CHAPTERS: readonly { id: string; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "timeline", label: "Timeline" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Toolkit" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

// The AI twin panel listens for this event, so any button can open it.
export const openAgent = () => window.dispatchEvent(new CustomEvent("agent:open"));

// The id of the section whose top edge has most recently crossed `line`
// (a fraction of the viewport height), or "" above the first one.
export function currentSection(ids: readonly string[], line = 0.55): string {
  const limit = window.innerHeight * line;
  let best = "";
  let bestTop = -Infinity;
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top;
    if (top < limit && top > bestTop) {
      best = id;
      bestTop = top;
    }
  }
  return best;
}
