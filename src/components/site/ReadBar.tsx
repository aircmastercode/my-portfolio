"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { SECTIONS, currentSection, openAgent } from "@/lib/site";

// The bar is hidden over the hero, so the hero is never the section it names.
const BELOW_HERO = SECTIONS.filter((s) => s.id !== "hero");
const IDS = BELOW_HERO.map((s) => s.id);
const LABEL = new Map<string, string>(BELOW_HERO.map((s) => [s.id, s.label]));

const RADIUS = 15;
const LENGTH = 2 * Math.PI * RADIUS;

// The floating bar at the bottom of the screen: a ring that fills as the page
// is read, the name of the section on screen, and a button for the AI twin.
// It steps aside over the hero, over the footer, and while the AI twin is open.
export default function ReadBar() {
  const [hidden, setHidden] = useState(true);
  const [section, setSection] = useState("");
  const [progress, setProgress] = useState(0);
  const [agentOpen, setAgentOpen] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const hero = document.getElementById("hero");
      const footer = document.querySelector<HTMLElement>("[data-dark]");
      const overHero = hero ? hero.getBoundingClientRect().bottom > 64 : false;
      const nearFooter = footer ? footer.getBoundingClientRect().top < vh * 0.85 : false;
      setHidden(overHero || nearFooter);
      setSection(currentSection(IDS));

      const scrollable = document.documentElement.scrollHeight - vh;
      const read = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      setProgress(Math.round(read * 100) / 100);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onAgent = (e: Event) => setAgentOpen((e as CustomEvent<boolean>).detail);

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("agent:state", onAgent);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("agent:state", onAgent);
      cancelAnimationFrame(raf);
    };
  }, []);

  const off = hidden || agentOpen;

  return (
    <div className={off ? "readbar is-hidden" : "readbar"} aria-hidden={off} inert={off}>
      <svg className="rb-ring" viewBox="0 0 36 36" aria-hidden>
        <circle className="rb-track" cx="18" cy="18" r={RADIUS} />
        <circle
          className="rb-fill"
          cx="18"
          cy="18"
          r={RADIUS}
          strokeDasharray={LENGTH}
          strokeDashoffset={LENGTH * (1 - progress)}
        />
      </svg>
      <span className="meta">
        <b>{LABEL.get(section) ?? profile.name}</b>
        <small>{Math.round(progress * 100)}% of the page</small>
      </span>
      <button type="button" className="go" aria-label="Ask my AI twin" onClick={openAgent}>
        {/* One wrapper, so the button's flex gap does not split the label. */}
        <span>
          Ask <span className="rb-long">my </span>AI twin
        </span>
        <span aria-hidden>&rarr;</span>
      </button>
    </div>
  );
}
