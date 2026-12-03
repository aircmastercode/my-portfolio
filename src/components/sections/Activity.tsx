import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";
import { ActivityGridClient } from "@/components/ui/ActivityGrid";
import { ExternalIcon } from "@/components/site/icons";

// Coding activity: a year of public contributions on one grid. A platform with
// no handle in the profile is left out everywhere.
export default function Activity() {
  const { github, leetcode, codeforces } = profile.codingPlatforms;
  const platforms = [
    { label: "GitHub", handle: github, href: `https://github.com/${github}` },
    { label: "LeetCode", handle: leetcode, href: `https://leetcode.com/u/${leetcode}` },
    { label: "Codeforces", handle: codeforces, href: `https://codeforces.com/profile/${codeforces}` },
  ].filter((p) => p.handle);
  const names = new Intl.ListFormat("en-GB", { type: "conjunction" }).format(platforms.map((p) => p.label));

  return (
    <InView as="section" id="activity" className="sec">
      <div className="wrap">
        <SectionHead
          index="07"
          label="Coding activity"
          title="Coding"
          marked="activity."
          sub={`A year of public activity on ${names}, on one grid, colour-coded by platform. Internship work lives in private repositories, so it does not show here.`}
        />

        <div className="card act-card rv">
          <div className="chips">
            {platforms.map((p) => (
              <a key={p.label} className="chip" href={p.href} target="_blank" rel="noopener noreferrer">
                {p.label} <b>@{p.handle}</b>
                <ExternalIcon />
              </a>
            ))}
          </div>
          <ActivityGridClient />
        </div>
      </div>
    </InView>
  );
}
