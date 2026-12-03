import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt, looksLikeOverride } from "@/lib/knowledge";
import { AGENT_TOOLS, describeAction, type ToolCall } from "@/lib/tools";
import { checkLimits } from "@/lib/limits";
import { getBooking } from "@/lib/booking";
import { profile } from "@/data/profile";

export const runtime = "nodejs";

// The AI twin's chat endpoint. The browser sends the conversation so far and
// gets back `{ text, toolCalls }`: the reply, and the page actions to carry out.

const MODEL = "claude-haiku-4-5";
const MAX_TOKENS = 500; // per model call
// One visitor message can take a few model calls: the model asks for an
// action, is told what the visitor now sees, and then finishes its reply.
const MAX_MODEL_CALLS = 3;
const MAX_HISTORY = 16; // messages kept from the conversation
const MAX_MESSAGE_CHARS = 2000;

const REDIRECT = `I'm here to tell you about ${profile.name.split(" ")[0]}'s work. Ask me about a project, an internship, or how to get in touch.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

const say = (text: string, status = 200) => NextResponse.json({ text, toolCalls: [] }, { status });

// Keeps only well-formed messages, caps their length, and makes the list start
// with the visitor, as the model's API expects. That drops the greeting the
// panel shows first; the system prompt tells the model it was already said.
function cleanHistory(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  const messages: ChatMessage[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") continue;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") continue;
    const text = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (text) messages.push({ role, content: text });
  }
  const recent = messages.slice(-MAX_HISTORY);
  const firstFromVisitor = recent.findIndex((m) => m.role === "user");
  return firstFromVisitor < 0 ? [] : recent.slice(firstFromVisitor);
}

// A reply that ran out of room is cut back to its last complete sentence.
function endCleanly(text: string): string {
  const whole = text.match(/^[\s\S]*[.!?](?=\s|$)/)?.[0];
  return whole && whole.length > text.length * 0.5 ? whole : `${text}…`;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return say("My AI twin is offline at the moment. The contact section has my email and LinkedIn.");
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const history = cleanHistory(body.messages);
  const last = history[history.length - 1];
  if (!last || last.role !== "user") {
    return NextResponse.json({ error: "no_user_message" }, { status: 400 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "anon";
  const limit = await checkLimits(ip);
  if (limit === "too_fast") {
    return say("You're sending messages a little fast. Give me a few seconds to catch up.", 429);
  }
  if (limit === "daily_cap") {
    return say(`I've answered a lot of questions today and need a rest. You can reach me directly at ${profile.email}.`);
  }

  if (last.content.length >= MAX_MESSAGE_CHARS) {
    return say("That message is too long for me to take in. Could you ask it in a few sentences?");
  }
  if (looksLikeOverride(last.content)) return say(REDIRECT);

  const anthropic = new Anthropic({ apiKey });
  const messages: Anthropic.MessageParam[] = history.map((m) => ({ role: m.role, content: m.content }));
  const said: string[] = [];
  const toolCalls: ToolCall[] = [];
  let ranOutOfRoom = false;

  try {
    for (let call = 0; call < MAX_MODEL_CALLS; call++) {
      const response = await anthropic.messages.create({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        // The prompt is the same for every visitor, so it is cached.
        system: [{ type: "text", text: buildSystemPrompt(), cache_control: { type: "ephemeral" } }],
        tools: AGENT_TOOLS,
        messages,
      });

      const requests: Anthropic.ToolUseBlock[] = [];
      for (const block of response.content) {
        if (block.type === "text" && block.text.trim()) said.push(block.text.trim());
        else if (block.type === "tool_use") requests.push(block);
      }
      ranOutOfRoom = response.stop_reason === "max_tokens";
      if (response.stop_reason !== "tool_use" || requests.length === 0) break;

      // Record each action for the browser, and tell the model what it did so
      // the next call can finish the reply in words.
      const booking = requests.some((r) => r.name === "book_meeting") ? await getBooking() : null;
      const results: Anthropic.ToolResultBlockParam[] = requests.map((request) => {
        const input = (request.input ?? {}) as Record<string, unknown>;
        const action = describeAction(request.name, input, booking);
        // An action asked for twice in one reply is carried out once.
        const repeated = toolCalls.some((done) => done.label === action?.label);
        if (action && !repeated) toolCalls.push({ name: request.name, input, label: action.label });
        return {
          type: "tool_result",
          tool_use_id: request.id,
          content: action ? action.note : "That section or project does not exist on this page.",
          is_error: !action,
        };
      });
      messages.push({ role: "assistant", content: response.content }, { role: "user", content: results });
    }
  } catch (err) {
    console.error("AI twin: the model call failed:", err);
    return say("Something went wrong on my side just now. Try again in a moment, or look around the page.");
  }

  // The prompt asks for plain text. If bold markers slip through, drop them.
  let text = said.join("\n\n").replace(/\*\*(.+?)\*\*/g, "$1");
  if (ranOutOfRoom && text) text = endCleanly(text);
  if (!text) text = toolCalls.length ? "Here you go. It's on your screen now." : REDIRECT;

  return NextResponse.json({ text, toolCalls });
}
