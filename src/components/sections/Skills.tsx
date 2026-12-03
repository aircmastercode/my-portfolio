import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";

// Toolkit: the skills, grouped by where they sit in the stack.
export default function Skills() {
  return (
    <InView as="section" id="skills" className="sec is-band">
      <div className="wrap">
        <SectionHead index="06" label="Toolkit" title="The" marked="toolkit." />

        <div className="kit">
          {profile.skills.map((group) => (
            <div key={group.group} className="card kit-card rv">
              <h3 className="eb">{group.group}</h3>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </InView>
  );
}
