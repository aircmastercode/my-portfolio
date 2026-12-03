import { profile } from "@/data/profile";
import InView from "@/components/site/InView";
import SectionHead from "@/components/site/SectionHead";
import { ExternalIcon } from "@/components/site/icons";

// Experience: one card per internship, newest first. A role with a review in
// the Praise section links down to it.
export default function Experience() {
  return (
    <InView as="section" id="experience" className="sec">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Experience"
          title="Where I've"
          marked="shipped."
          sub="Three internships, each ending in working software: enterprise AI at Showpad, a US data-integration company, and the IT arm of Indian Railways."
        />

        <div className="jobs">
          {profile.experience.map((job) => {
            const reviewed = profile.testimonials.some((t) => t.company === job.company);
            const certificate = profile.certificates.find((c) => c.company === job.company);
            return (
              <article key={job.company} className="card job rv">
                <header>
                  <span className="chip is-tape">{job.period}</span>
                  <h3>{job.role}</h3>
                  <p className="job-at">{job.company}</p>
                  <p className="job-place">{job.location}</p>
                  {reviewed && (
                    <a className="text-link" href="#testimonials">
                      Read the review <span aria-hidden>&darr;</span>
                    </a>
                  )}
                  {certificate && (
                    <a className="text-link" href={certificate.href} target="_blank" rel="noopener noreferrer">
                      View certificate <ExternalIcon />
                    </a>
                  )}
                </header>
                <div>
                  <ul className="dots">
                    {job.highlights.map((text) => (
                      <li key={text.slice(0, 32)}>{text}</li>
                    ))}
                  </ul>
                  <ul className="chips" aria-label="Tools used">
                    {job.stack.map((tool) => (
                      <li key={tool} className="chip is-quiet">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </InView>
  );
}
