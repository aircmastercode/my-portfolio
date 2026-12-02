import { profile } from "@/data/profile";

// The four key facts in a ruled strip under the hero.
export default function Facts() {
  return (
    <section className="facts" aria-label="Key facts">
      <div className="wrap facts-in">
        {profile.facts.map((fact) => (
          <div key={fact.label}>
            <span className="eb">{fact.label}</span>
            <b>{fact.value}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
