import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";

const KIND: Record<string, string> = {
  education: "Education",
  work: "Work",
  project: "Project",
  milestone: "Milestone",
  writing: "Writing",
};

// Timeline: every milestone in date order, grouped under its year.
export default function Timeline() {
  const events = [...profile.timeline].sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  const years = [...new Set(events.map((e) => e.sortKey.slice(0, 4)))];

  return (
    <InView as="section" id="timeline" className="sec is-band">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Timeline"
          title="The arc,"
          marked="so far."
          sub="From first year at BITS Pilani to a platform service in production, with the writing in public along the way."
        />

        <div className="tl">
          {years.map((year) => (
            <section key={year} className="tl-year rv" aria-label={year}>
              <h3>{year}</h3>
              <ol>
                {events
                  .filter((e) => e.sortKey.startsWith(year))
                  .map((e) => (
                    <li key={e.title} className={`tl-row is-${e.category}`}>
                      {/* Under a year heading the month is enough: "Aug", not "Aug 2023". */}
                      <span className="tl-date">{e.date.replace(` ${year}`, "")}</span>
                      <div>
                        <b>{e.title}</b>
                        <p>{e.subtitle}</p>
                      </div>
                      <span className="chip is-quiet">{KIND[e.category] ?? e.category}</span>
                    </li>
                  ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </InView>
  );
}
