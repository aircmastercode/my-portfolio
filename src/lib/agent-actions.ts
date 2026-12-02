// Client-side execution of the AI agent's tool calls — the agent's "hands".
// Decoupled via window events so any component can react.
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

export function executeToolCall(call: ToolCall) {
  switch (call.name) {
    case "navigate_to_section": {
      const section = String(call.input.section || "");
      if (section) scrollToSection(section);
      break;
    }
    case "highlight_project": {
      const id = String(call.input.project_id || "");
      scrollToSection("projects");
      window.dispatchEvent(new CustomEvent("agent:highlight-project", { detail: id }));
      break;
    }
    case "book_meeting": {
      window.dispatchEvent(new CustomEvent("agent:book"));
      break;
    }
    case "download_resume": {
      downloadResume();
      break;
    }
    default:
      break;
  }
}

export function executeToolCalls(calls: ToolCall[]) {
  // Stagger slightly so multiple UI actions feel intentional, not jarring.
  calls.forEach((call, i) => {
    setTimeout(() => executeToolCall(call), i * 600);
  });
}
