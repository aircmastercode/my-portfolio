import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";

// How I think: one statement, then the four decision principles behind it.
export default function Approach() {
  const a = profile.approach;
  return (
    <InView as="section" id="approach" className="sec is-band">
      <div className="wrap">
        <SectionHead index="02" label="How I think" title="How I" marked="think." />

        <p className="creed rv">
          {a.statement.map((part) =>
            part.marked ? (
              <span key={part.text} className="hl">
                {part.text}
              </span>
            ) : (
              part.text
            )
          )}
        </p>

        <div className="rules">
          {a.principles.map((p, i) => (
            <figure key={p.quote} className="card rule-card rv">
              <span className="eb">Principle {String(i + 1).padStart(2, "0")}</span>
              <blockquote>{p.quote}</blockquote>
              <figcaption>{p.context}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </InView>
  );
}
