"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { profile, type Proof } from "@/data/profile";
import { scrollToSection } from "@/lib/agent-actions";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { CheckIcon, ChevronIcon } from "@/components/site/icons";

const proofs = profile.hero.proofs;
const two = (n: number) => String(n).padStart(2, "0");

// Go to where a number comes from: its project, opened, or a section.
function openEvidence(proof: Proof) {
  if (proof.project) {
    scrollToSection("projects");
    window.dispatchEvent(new CustomEvent("agent:highlight-project", { detail: proof.project }));
  } else if (proof.section) {
    scrollToSection(proof.section);
  }
}

// Shows a value like "58.6%" or "270+". With `animate`, the number in it counts
// up from zero; the text around the number stays as written.
function Count({ value, animate }: { value: string; animate: boolean }) {
  const parts = value.match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
  const target = parts ? parseFloat(parts[2]) : 0;
  const decimals = parts?.[2].includes(".") ? 1 : 0;
  const [shown, setShown] = useState(animate ? 0 : target);

  useEffect(() => {
    if (!animate) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 800);
      setShown(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate, target]);

  if (!parts) return <>{value}</>;
  return (
    <>
      {parts[1]}
      {shown.toFixed(decimals)}
      {parts[3]}
    </>
  );
}

// The card beside the headline. It shows one measured fact at a time and moves
// on when the current segment of the bar at the bottom has filled. Hovering or
// focusing the card pauses it, and with reduced motion it only moves by hand.
export default function ProofCard() {
  const [index, setIndex] = useState(0);
  const [stepped, setStepped] = useState(false);
  const reduce = usePrefersReducedMotion();
  const proof = proofs[index];

  const step = (by: number) => {
    setStepped(true);
    setIndex((i) => (i + by + proofs.length) % proofs.length);
  };

  return (
    <div className="proof-wrap rise" style={{ "--d": "0.35s" } as CSSProperties}>
      <div className="proof" role="group" aria-label="The proof, one number at a time">
        <div className="proof-top">
          <span className="eb">
            Proof <b>{two(index + 1)}</b> / {two(proofs.length)}
          </span>
          <span key={index} className="proof-how proof-swap">
            <CheckIcon />
            {proof.how}
          </span>
        </div>

        <button type="button" className="proof-main" onClick={() => openEvidence(proof)}>
          {/* Keyed by the fact, so each new one mounts fresh and animates in. */}
          <span key={index} className="proof-swap block">
            <span className="proof-lead">{proof.lead}</span>
            <span className="proof-val">
              <Count value={proof.value} animate={stepped && !reduce} />
            </span>
            <span className="proof-unit">{proof.unit}</span>
            <span className="proof-note">{proof.note}</span>
            <span className="proof-go">
              See where it comes from <span aria-hidden>&rarr;</span>
            </span>
          </span>
        </button>

        <div className="proof-foot">
          <div className="proof-segs" aria-hidden>
            {proofs.map((p, i) => (
              <i key={p.value + p.unit} className={i < index ? "is-done" : undefined}>
                {i === index && <b key={index} onAnimationEnd={() => step(1)} />}
              </i>
            ))}
          </div>
          <div className="proof-nav">
            <button type="button" aria-label="Previous number" onClick={() => step(-1)}>
              <ChevronIcon dir="left" />
            </button>
            <button type="button" aria-label="Next number" onClick={() => step(1)}>
              <ChevronIcon dir="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
