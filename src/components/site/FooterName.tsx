"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

const [FIRST, ...REST] = profile.name.split(" ");

// The name at the foot of the page, set very large, with a dimension line over
// it like the ones on an engineering drawing. The figure on the line is the
// real width of the name on this screen, and it updates when the window does.
export default function FooterName() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sizes = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    sizes.observe(el);
    const views = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        views.disconnect();
      },
      { threshold: 0.5 }
    );
    views.observe(el);
    return () => {
      sizes.disconnect();
      views.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={seen ? "ft-name is-in" : "ft-name"}>
      <div className="ft-dim" aria-hidden>
        <i />
        <span>{width ? `${width.toLocaleString("en-US")} px, measured live` : "\u00a0"}</span>
        <i />
      </div>
      <p className="ft-word" aria-label={profile.name}>
        <span aria-hidden>{FIRST}</span>
        <span aria-hidden>{REST.join(" ")}.</span>
      </p>
    </div>
  );
}
