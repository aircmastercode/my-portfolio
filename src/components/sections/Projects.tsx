"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile, type Project } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";
import { CloseIcon, ExternalIcon } from "@/components/site/icons";

// Selected work: a card per project. A card opens the project in a dialog. The
// hero's proof card and the AI twin open one too, by sending the
// "agent:highlight-project" event with the project's id.
export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  // The card button that opened the dialog, so focus can go back to it.
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const project = profile.projects.find((p) => p.id === (e as CustomEvent<string>).detail);
      if (project) setActive(project);
    };
    const onClose = () => setActive(null);
    window.addEventListener("agent:highlight-project", onOpen);
    window.addEventListener("agent:close-project", onClose);
    return () => {
      window.removeEventListener("agent:highlight-project", onOpen);
      window.removeEventListener("agent:close-project", onClose);
    };
  }, []);

  const close = useCallback(() => {
    setActive(null);
    opener.current?.focus();
    opener.current = null;
  }, []);

  return (
    <InView as="section" id="projects" className="sec">
      <div className="wrap">
        <SectionHead
          index="05"
          label="Selected work"
          title="Selected"
          marked="work."
          sub="Each one ends with a decision principle, because the decision is what matters most."
        />

        <div className="work-grid">
          {profile.projects.map((project) => (
            <article key={project.id} className="card work lift rv">
              <div className="work-top">
                <span className="chip">{project.badge}</span>
                <span className="work-when">{project.period}</span>
              </div>
              <h3>
                {/* The button's click area is stretched over the whole card. */}
                <button
                  type="button"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setActive(project);
                  }}
                >
                  {project.title}
                </button>
              </h3>
              <p className="work-sum">{project.summary}</p>
              <p className="work-stack">{project.stack.slice(0, 4).join(" · ")}</p>
              <span className="text-link" aria-hidden>
                Open project <span>&rarr;</span>
              </span>
            </article>
          ))}
        </div>
      </div>

      {active && <ProjectDialog project={active} onClose={close} />}
    </InView>
  );
}

// The dialog is not modal: the AI twin's panel stays usable beside it. Escape,
// the close button and a click outside all close it.
function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Focus moves into the dialog, unless the visitor is in the AI twin's chat,
    // where taking the cursor away would interrupt their typing.
    if (!document.activeElement?.closest(".twin")) closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="pm" onClick={onClose}>
      <div className="pm-card" role="dialog" aria-labelledby="pm-title" onClick={(e) => e.stopPropagation()}>
        <div className="pm-top">
          <span className="chip">{project.badge}</span>
          <span className="work-when">{project.period}</span>
          <button ref={closeButton} type="button" className="pm-x" aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <div className="pm-body">
          <h3 id="pm-title">{project.title}</h3>
          <p className="pm-sum">{project.summary}</p>

          <ul className="dots">
            {project.bullets.map((text) => (
              <li key={text.slice(0, 32)}>{text}</li>
            ))}
          </ul>

          <div className="pm-rule">
            <span className="eb">Decision principle</span>
            <p>{project.principle}</p>
          </div>

          <ul className="chips" aria-label="Tools used">
            {project.stack.map((tool) => (
              <li key={tool} className="chip is-quiet">
                {tool}
              </li>
            ))}
          </ul>

          {project.links.length > 0 && (
            <div className="pm-links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="btn btn-paper btn-sm"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ExternalIcon />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
