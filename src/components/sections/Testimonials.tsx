import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";
import { ExternalIcon } from "@/components/site/icons";

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

// Praise: what people Tanush has worked for say, and any certificates. The
// section is left out when there is nothing to show.
export default function Testimonials() {
  // Copied into plain lists: the profile's lists have a fixed length in their
  // type, which would make "is it empty?" a comparison TypeScript rejects.
  const testimonials = [...profile.testimonials];
  const certificates = [...profile.certificates];
  if (testimonials.length === 0 && certificates.length === 0) return null;

  return (
    <InView as="section" id="testimonials" className="sec">
      <div className="wrap">
        <SectionHead
          index="09"
          label="Praise"
          title="What people"
          marked="say."
          sub={
            certificates.length > 0
              ? "Reviews from the people I've worked for, and the credentials to back the work."
              : "Reviews from the people I've worked for."
          }
        />

        <div className={testimonials.length === 1 ? "quotes is-single" : "quotes"}>
          {testimonials.map((t) => (
            <figure key={t.name} className="card quote rv">
              <span className="quote-mark" aria-hidden>
                &ldquo;
              </span>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="quote-ava" aria-hidden>
                  {initials(t.name)}
                </span>
                <span>
                  <b>{t.name}</b>
                  <small>{t.role}</small>
                </span>
                <span className="chip is-quiet">{t.relationship}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {certificates.length > 0 && (
          <div className="card wins rv">
            <h3 className="eb">Certificates</h3>
            <ul className="dots">
              {certificates.map((c) => (
                <li key={c.title}>
                  <a className="text-link" href={c.href} target="_blank" rel="noopener noreferrer">
                    {c.title} <ExternalIcon />
                  </a>
                  <br />
                  {c.issuer}, {c.date}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </InView>
  );
}
