// Page structure shared by the nav, the floating pill and the footer.
// Keep the order the same as the sections in `src/app/page.tsx`.

export type Chapter = { id: string; label: string };

// The links in the top nav and the footer.
export const CHAPTERS: readonly Chapter[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "timeline", label: "Timeline" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Toolkit" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

// Every section the floating pill can name while it is on screen.
export const SECTION_LABELS: readonly Chapter[] = [
  { id: "overview", label: "At a glance" },
  { id: "about", label: "About" },
  { id: "approach", label: "How I think" },
  { id: "experience", label: "Experience" },
  { id: "timeline", label: "Timeline" },
  { id: "projects", label: "Selected work" },
  { id: "skills", label: "Toolkit" },
  { id: "activity", label: "Coding activity" },
  { id: "writing", label: "Writing" },
  { id: "testimonials", label: "Praise" },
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
