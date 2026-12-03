import type Anthropic from "@anthropic-ai/sdk";
import { profile } from "@/data/profile";
import { SECTIONS } from "@/lib/site";
import type { Booking } from "@/lib/booking";

// The actions the AI twin can take on the page. The model asks for an action,
// the server tells it what the visitor now sees so it can finish its reply,
// and the browser carries the action out (`src/lib/agent-actions.ts`).
export const AGENT_TOOLS: Anthropic.Tool[] = [
  {
    name: "navigate_to_section",
    description: "Scroll the page to one of its sections, so the visitor sees what you are talking about.",
    input_schema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          enum: SECTIONS.map((s) => s.id),
          description: "The section to scroll to.",
        },
      },
      required: ["section"],
    },
  },
  {
    name: "highlight_project",
    description:
      "Open one project on the visitor's screen, with its details and links. It scrolls to the work section by itself.",
    input_schema: {
      type: "object",
      properties: {
        project_id: {
          type: "string",
          enum: profile.projects.map((p) => p.id),
          description: "The project to open.",
        },
      },
      required: ["project_id"],
    },
  },
  {
    name: "book_meeting",
    description:
      "Open the booking calendar so the visitor can set up a call with the real Tanush. Use it only when the visitor asks to book, schedule or set up a call or meeting.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "download_resume",
    description: "Start a download of Tanush's resume PDF. Use it only when the visitor asks for the resume or CV.",
    input_schema: { type: "object", properties: {} },
  },
];

// One action for the browser to carry out. `label` is the line shown under the
// reply in the chat, such as "Showing: Experience".
export type ToolCall = {
  name: string;
  input: Record<string, unknown>;
  label: string;
};

// Works out what a requested action will do. `label` is for the visitor and
// `note` goes back to the model. Returns null when the request names a section
// or project that does not exist.
export function describeAction(
  name: string,
  input: Record<string, unknown>,
  booking: Booking | null
): { label: string; note: string } | null {
  switch (name) {
    case "navigate_to_section": {
      const section = SECTIONS.find((s) => s.id === input.section);
      if (!section) return null;
      return {
        label: `Showing: ${section.label}`,
        note: `The page has scrolled to the "${section.label}" section. On screen now: ${section.shows}.`,
      };
    }
    case "highlight_project": {
      const project = profile.projects.find((p) => p.id === input.project_id);
      if (!project) return null;
      return {
        label: `Opened: ${project.title}`,
        note: `"${project.title}" is now open on the visitor's screen, with its summary, details, decision principle and links. Since they can read it there, tell the story briefly in your own words: the problem, the hard part, and where it stands.`,
      };
    }
    case "book_meeting":
      if (booking?.mode === "calendar") {
        return {
          label: "Opened the booking calendar",
          note: "The booking calendar is opening on the visitor's screen, where they can pick a time. If it does not appear, the Book a call button in the contact section opens it.",
        };
      }
      return {
        label: "Showing: Contact",
        note: `There is no online calendar at the moment, so the contact section is on screen instead. Ask the visitor to email ${profile.email} with a few times that suit them, or to message on LinkedIn.`,
      };
    case "download_resume":
      return {
        label: "Resume downloaded",
        note: `The download has started in the visitor's browser. Tell them "My resume is downloading."`,
      };
    default:
      return null;
  }
}
