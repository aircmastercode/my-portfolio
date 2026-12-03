import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import { ChatIllustration, StudyIllustration } from "@/components/site/icons";

// "At a glance": where things stand now, the degree, and three numbers.
export default function Overview() {
  const g = profile.glance;

  return (
    <InView as="section" id="overview" className="glance" aria-label={g.eyebrow}>
      <div className="wrap">
        <div className="glance-head">
          <div>
            <span className="eb">{g.eyebrow}</span>
            <h2 className="sec-title">
              {g.title.plain} <span className="hl">{g.title.marked}</span>
            </h2>
            <p className="sec-sub">{g.sub}</p>
          </div>
          <div className="stamp" aria-hidden>
            {g.stamp[0]}
            <br />
            {g.stamp[1]}
          </div>
        </div>

        <div className="glance-grid">
          <div className="g-card is-big is-now">
            <div>
              <span className="g-tag">{g.current.tag}</span>
              <h3>
                {g.current.title.plain} <span className="hl">{g.current.title.marked}</span>
              </h3>
              <p>{g.current.text}</p>
            </div>
            <ChatIllustration className="g-ill" />
          </div>

          <div className="g-card is-big">
            <div>
              <span className="g-tag">{g.education.tag}</span>
              <h3>
                {g.education.title.plain} <span className="hl">{g.education.title.marked}</span>
              </h3>
              <ul className="dots">
                {g.education.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <StudyIllustration className="g-ill" />
          </div>

          {g.tiles.map((tile) => (
            <div key={tile.label} className="g-card">
              <div className="g-num">{tile.value}</div>
              <div className="g-label">{tile.label}</div>
              <p>{tile.text}</p>
            </div>
          ))}
        </div>
      </div>
    </InView>
  );
}
