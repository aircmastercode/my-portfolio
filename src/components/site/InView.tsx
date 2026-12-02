"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  as?: "section" | "div" | "article";
  id?: string;
  className?: string;
  /** How much of the element must be visible before it counts as in view. */
  threshold?: number;
  children: ReactNode;
  "aria-label"?: string;
};

// Adds the class `is-in` the first time the element scrolls into view. The CSS
// decides what that starts, so entrance animations live with the styles.
export default function InView({ as = "div", className = "", threshold = 0.15, children, ...rest }: Props) {
  // All three tags take the same props here, so type the element as a div.
  const Tag = as as "div";
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={seen ? `${className} is-in` : className} {...rest}>
      {children}
    </Tag>
  );
}
