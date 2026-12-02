import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import AgentButton from "@/components/site/AgentButton";
import ProofCard from "@/components/site/ProofCard";
import { DownloadIcon } from "@/components/site/icons";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

// The moving band that closes the hero. The list is written four times so the
// strip can slide by half its width and loop without a seam on any screen.
function Tape() {
  return (
    <div className="tape">
      <div className="tape-tr" aria-hidden>
        {[0, 1, 2, 3].flatMap((copy) =>
          profile.tape.flatMap((item) => [
            <span key={`${copy}-${item}`}>{item}</span>,
            <i key={`${copy}-${item}-mark`} />,
          ])
        )}
      </div>
      <ul className="sr-only">
        {profile.tape.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// Top of the page: the headline on the left, the proof card on the right, and
// the measuring tape along the bottom edge.
export default function Hero() {
  const h = profile.hero;
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="wrap hero-in">
        <div>
          <p className="eb rise">{h.eyebrow}</p>
          <h1 className="h-title">
            {h.lines.map((text) => (
              <span key={text} className="ln">
                <span>{text} </span>
              </span>
            ))}
            <span className="ln">
              <span>
                {h.last.plain} <span className="hl">{h.last.marked}</span>
              </span>
            </span>
          </h1>
          <p className="lede rise" style={delay("0.3s")}>
            {h.lede}
          </p>
          <div className="ctas rise" style={delay("0.4s")}>
            <AgentButton className="btn btn-ink">
              Talk to my AI twin <span aria-hidden>&rarr;</span>
            </AgentButton>
            <a className="btn btn-paper" href={profile.resumeUrl} download="Tanush-Singhal-Resume.pdf">
              <DownloadIcon />
              Download resume
            </a>
          </div>
        </div>

        <ProofCard />
      </div>

      <Tape />

      {/* The card shows one number at a time, so list them all once for screen readers. */}
      <ul className="sr-only">
        {h.proofs.map((p) => (
          <li key={p.value + p.unit}>
            {p.lead} {p.value} {p.unit}. {p.note}
          </li>
        ))}
      </ul>
    </section>
  );
}
