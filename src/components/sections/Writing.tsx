import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";
import { ExternalIcon } from "@/components/site/icons";

// Writing: the published articles, then the short list of achievements.
export default function Writing() {
  return (
    <InView as="section" id="writing" className="sec is-band">
      <div className="wrap">
        <SectionHead
          index="08"
          label="Writing"
          title="I write about the"
          marked="trade-offs."
          sub="Long-form engineering essays on Medium. The inventory agent also has a video and a podcast walkthrough."
        />

        <div className="posts">
          {profile.writing.map((post) => (
            <a
              key={post.title}
              className="card post lift rv"
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="chip">{post.tag}</span>
              <h3>{post.title}</h3>
              <p>{post.blurb}</p>
              <span className="text-link">
                Read on Medium <ExternalIcon />
              </span>
            </a>
          ))}
        </div>

        <div className="card wins rv">
          <h3 className="eb">Achievements</h3>
          <ul className="dots">
            {profile.achievements.map((text) => (
              <li key={text.slice(0, 32)}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </InView>
  );
}
