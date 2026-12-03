// Carries out the AI twin's actions in the browser. Each one is announced as a
// window event, so the component that owns the behaviour can respond to it.
import type { ToolCall } from "@/lib/tools";

// Scrolls a section to the top of the screen. The page's `scroll-padding-top`
// keeps it clear of the fixed nav.
export function scrollToSection(section: string) {
  const el = document.getElementById(section);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export function downloadResume(url = "/resume.pdf") {
  const a = document.createElement("a");
  a.href = url;
  a.download = "Tanush-Singhal-Resume.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// True for an action that changes what is on screen. The chat panel uses this
// to step aside on small screens, where it would cover the result.
export const changesScreen = (call: ToolCall) => call.name !== "download_resume";

export function executeToolCall(call: ToolCall) {
  switch (call.name) {
    case "navigate_to_section":
      window.dispatchEvent(new CustomEvent("agent:close-project"));
      scrollToSection(String(call.input.section || ""));
      break;
    case "highlight_project":
      scrollToSection("projects");
      window.dispatchEvent(
        new CustomEvent("agent:highlight-project", { detail: String(call.input.project_id || "") })
      );
      break;
    case "book_meeting":
      window.dispatchEvent(new CustomEvent("agent:close-project"));
      window.dispatchEvent(new CustomEvent("agent:book"));
      break;
    case "download_resume":
      downloadResume();
      break;
  }
}

// Runs actions one after another with a short gap, so two in a row read as
// two steps and not as one jump.
export function executeToolCalls(calls: readonly ToolCall[]) {
  calls.forEach((call, i) => {
    window.setTimeout(() => executeToolCall(call), i * 600);
  });
}
