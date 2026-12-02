"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { CHAPTERS, currentSection, openAgent } from "@/lib/site";
import Brand from "@/components/site/Brand";
import { CloseIcon, MenuIcon } from "@/components/site/icons";

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

// The fixed top bar: the name on the left and the AI twin button on the right.
// Wide screens show the chapter links in the middle. Narrower ones get a menu
// button that drops the same links down as a list.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 10);
      // Over a dark section the bar switches to light text.
      let overDark = false;
      document.querySelectorAll<HTMLElement>("[data-dark]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) overDark = true;
      });
      setDark(overDark);
      setActive(currentSection(CHAPTER_IDS));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Escape closes the menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const className = ["site-nav", scrolled && "is-scrolled", dark && "is-dark"].filter(Boolean).join(" ");

  const links = (onPick?: () => void) =>
    CHAPTERS.map((c) => (
      <a
        key={c.id}
        href={`#${c.id}`}
        className={active === c.id ? "is-on" : undefined}
        aria-current={active === c.id ? "location" : undefined}
        onClick={onPick}
      >
        {c.label}
      </a>
    ));

  return (
    <header className={className}>
      <div className="wrap nav-in">
        <a href="#hero" aria-label={`${profile.name}, back to top`}>
          <Brand />
        </a>

        <nav className="chap" aria-label="Chapters">
          {links()}
        </nav>

        <div className="nav-acts">
          <button
            type="button"
            className="btn btn-ink btn-sm"
            aria-label="Talk to my AI twin"
            onClick={() => {
              setMenuOpen(false);
              openAgent();
            }}
          >
            {/* One wrapper, so the button's flex gap does not split the label. */}
            <span>
              <span className="nav-long">Talk to my </span>AI twin
            </span>
          </button>
          <button
            type="button"
            className="nav-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-sheet"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* The same links as a drop-down list. Only narrower screens show it. */}
      <nav id="nav-sheet" className="nav-sheet" aria-label="Chapters" hidden={!menuOpen}>
        {links(() => setMenuOpen(false))}
      </nav>
    </header>
  );
}
