import Image from "next/image";
import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";

// About: the story in three paragraphs beside the photo, then the four things
// Tanush is known for.
export default function About() {
  const a = profile.about;
  return (
    <InView as="section" id="about" className="sec">
      <div className="wrap">
        <SectionHead index="01" label="About" title={a.title.plain} marked={a.title.marked} />

        <div className="about-grid rv">
          <div className="about-text">
            {a.paragraphs.map((text) => (
              <p key={text.slice(0, 32)}>{text}</p>
            ))}
          </div>
          <figure className="about-photo">
            <Image
              src={a.photo.src}
              alt={`${profile.name} in the Himalayas`}
              fill
              sizes="(max-width: 900px) 90vw, 440px"
            />
            <figcaption className="chip">{a.photo.caption}</figcaption>
          </figure>
        </div>

        <div className="known rv">
          <h3 className="eb">Things I&apos;m known for</h3>
          <ol>
            {a.knownFor.map((text, i) => (
              <li key={text.slice(0, 32)}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                {text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </InView>
  );
}
