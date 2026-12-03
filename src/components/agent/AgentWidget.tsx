"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { changesScreen, executeToolCall, executeToolCalls } from "@/lib/agent-actions";
import type { ToolCall } from "@/lib/tools";
import { CloseIcon, MinimizeIcon, SendIcon } from "@/components/site/icons";

// The AI twin: a text chat in a panel at the corner of the screen. It answers
// from `/api/chat` and can act on the page (scroll to a section, open a
// project, open the booking calendar, download the resume). Any button on the
// page opens it by sending the "agent:open" event.

type Message = { role: "user" | "assistant"; content: string; actions?: ToolCall[] };

const FIRST_NAME = profile.name.split(" ")[0];
const GREETING: Message = { role: "assistant", content: profile.twin.greeting };
const NEXT_STOP = "Next stop, please";

// Below this width the panel covers most of the screen, so it folds down to
// its header when the twin does something on the page.
const isSmallScreen = () => window.matchMedia("(max-width: 1023px)").matches;

const LINK = /(https?:\/\/[^\s<>"']+[^\s<>"'.,!?;:)\]])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

// A web address without its protocol, with the middle of a long one left out.
function shortUrl(url: string): string {
  const bare = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return bare.length > 44 ? `${bare.slice(0, 30)}…${bare.slice(-10)}` : bare;
}

// The reply as text, with web and email addresses turned into links.
function withLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, url, email] = match;
    if (match.index > at) parts.push(text.slice(at, match.index));
    parts.push(
      url ? (
        <a key={match.index} href={url} target="_blank" rel="noopener noreferrer">
          {shortUrl(url)}
        </a>
      ) : (
        <a key={match.index} href={`mailto:${email}`}>
          {email}
        </a>
      )
    );
    at = match.index + whole.length;
  }
  if (at < text.length) parts.push(text.slice(at));
  return parts;
}

export default function AgentWidget() {
  const [open, setOpen] = useState(false);
  const [mini, setMini] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const panelRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Any button on the page opens the panel by sending "agent:open".
  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setMini(false);
    };
    window.addEventListener("agent:open", onOpen);
    return () => window.removeEventListener("agent:open", onOpen);
  }, []);

  // Tell the page whether the panel is open, so the reading bar can step aside
  // and a project dialog can make room for it.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("agent:state", { detail: open }));
    const root = document.documentElement;
    if (open) root.dataset.twin = mini ? "mini" : "open";
    else delete root.dataset.twin;
  }, [open, mini]);

  // On a desktop, put the cursor in the box. On a touch screen that would
  // bring up the keyboard over the conversation, so leave it.
  useEffect(() => {
    if (open && !mini && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [open, mini]);

  // Keep the panel above the on-screen keyboard on phones.
  useEffect(() => {
    const viewport = window.visualViewport;
    const panel = panelRef.current;
    if (!open || !viewport || !panel) return;
    const place = () => {
      const covered = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      panel.style.setProperty("--kb", `${Math.round(covered)}px`);
    };
    place();
    viewport.addEventListener("resize", place);
    viewport.addEventListener("scroll", place);
    return () => {
      viewport.removeEventListener("resize", place);
      viewport.removeEventListener("scroll", place);
    };
  }, [open]);

  // Follow the conversation to its newest line.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, thinking, mini]);

  // Carries out the twin's actions. On a small screen the panel folds down
  // first, so the visitor can see what happened.
  const act = useCallback((actions: readonly ToolCall[]) => {
    if (actions.length === 0) return;
    if (isSmallScreen() && actions.some(changesScreen)) setMini(true);
    if (actions.length === 1) executeToolCall(actions[0]);
    else executeToolCalls(actions);
  }, []);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || thinking) return;
      const conversation: Message[] = [...messages, { role: "user", content: question }];
      setMessages(conversation);
      setInput("");
      setThinking(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: conversation.map(({ role, content }) => ({ role, content })) }),
        });
        const data: { text?: string; toolCalls?: ToolCall[] } = await res.json();
        const actions = Array.isArray(data.toolCalls) ? data.toolCalls : [];
        setMessages((m) => [
          ...m,
          { role: "assistant", content: data.text || "I didn't catch that. Could you ask it another way?", actions },
        ]);
        act(actions);
      } catch {
        setMessages((m) => [
          ...m,
          { role: "assistant", content: "I couldn't reach the server just now. Try again in a moment." },
        ]);
      } finally {
        setThinking(false);
      }
    },
    [messages, thinking, act]
  );

  // Follow-up buttons under the newest reply: the starter questions not asked
  // yet, and "next stop" while a tour is under way.
  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));
  const last = messages[messages.length - 1];
  const onTour =
    last.role === "assistant" &&
    Boolean(last.actions?.some((a) => a.name === "navigate_to_section")) &&
    [...asked].some((q) => /\btour\b/i.test(q) || q === NEXT_STOP);
  const suggestions = [
    ...(onTour ? [NEXT_STOP] : []),
    ...profile.twin.starters.filter((q) => !asked.has(q)),
  ].slice(0, messages.length === 1 ? 4 : 3);

  const lastAction = [...messages].reverse().find((m) => m.actions?.length)?.actions?.at(-1);
  // Folded down, the panel still shows the start of the newest reply.
  const peek = mini && last.role === "assistant" && messages.length > 1 ? last.content : "";

  return (
    <aside
      ref={panelRef}
      className={mini ? "twin is-mini" : "twin"}
      role="dialog"
      aria-label={`Chat with ${FIRST_NAME}'s AI twin`}
      inert={!open}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      {/* Folded down, the whole header opens the chat again. */}
      <header className="twin-head" onClick={mini ? () => setMini(false) : undefined}>
        <span className="twin-ava" aria-hidden>
          {profile.initials}
        </span>
        <span className="twin-id">
          <b>{FIRST_NAME}&apos;s AI twin</b>
          <small>
            {mini && lastAction ? lastAction.label : thinking ? "Writing a reply…" : "Answers from his verified record"}
          </small>
        </span>
        <button
          type="button"
          className="twin-ic"
          aria-label={mini ? "Show the chat" : "Fold the chat down"}
          aria-expanded={!mini}
          onClick={(e) => {
            e.stopPropagation();
            setMini((m) => !m);
          }}
        >
          <MinimizeIcon flipped={mini} />
        </button>
        <button type="button" className="twin-ic" aria-label="Close the chat" onClick={() => setOpen(false)}>
          <CloseIcon />
        </button>
      </header>

      {peek && (
        <p className="twin-peek" onClick={() => setMini(false)}>
          {peek}
        </p>
      )}

      <div ref={logRef} className="twin-log" role="log" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "twin-row is-you" : "twin-row"}>
            <p className="twin-msg">{m.role === "user" ? m.content : withLinks(m.content)}</p>
            {m.actions && m.actions.length > 0 && (
              <div className="twin-acts">
                {m.actions.map((action, j) => (
                  <button
                    key={j}
                    type="button"
                    className="twin-act"
                    title="Do this again"
                    onClick={() => act([action])}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {thinking && (
          <div className="twin-row">
            <p className="twin-msg twin-dots" aria-label="Writing a reply">
              <i />
              <i />
              <i />
            </p>
          </div>
        )}

        {!thinking && suggestions.length > 0 && (
          <div className="twin-chips">
            {suggestions.map((q) => (
              <button key={q} type="button" onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        className="twin-form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about my work…"
          aria-label="Your question"
          maxLength={500}
          autoComplete="off"
          enterKeyHint="send"
        />
        <button type="submit" aria-label="Send" disabled={!input.trim() || thinking}>
          <SendIcon />
        </button>
      </form>
      <p className="twin-note">{profile.twin.note}</p>
    </aside>
  );
}
