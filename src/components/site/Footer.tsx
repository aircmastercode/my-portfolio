import { profile } from "@/data/profile";
import type { Booking } from "@/lib/booking";
import { CHAPTERS } from "@/lib/site";
import Brand from "@/components/site/Brand";
import FooterName from "@/components/site/FooterName";
import VisitorCounter from "@/components/ui/VisitorCounter";
import { ExternalIcon } from "@/components/site/icons";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

// The dark foot of the page: who this is, where everything lives, the name set
// very large, and a last line with the copyright and a way back up. The
// booking link is only shown while the calendar exists.
export default function Footer({ booking }: { booking: Booking }) {
  const f = profile.footer;
  const elsewhere = [
    { label: "LinkedIn", href: profile.socials.linkedin },
    { label: "GitHub", href: profile.socials.github },
    { label: "Medium", href: profile.socials.medium },
  ];

  return (
    <footer className="site-foot" data-dark>
      <div className="wrap foot-in">
        <div className="ft-grid">
          <div className="ft-brand">
            <Brand />
            <p>{f.blurb}</p>
            <span className="ft-chip">{f.chip}</span>
          </div>

          <nav className="ft-col" aria-label="Portfolio">
            <b>Portfolio</b>
            {CHAPTERS.map((c) => (
              <a key={c.id} href={`#${c.id}`}>
                {c.label}
              </a>
            ))}
          </nav>

          <div className="ft-col">
            <b>Elsewhere</b>
            <p>{f.elsewhere}</p>
            {elsewhere.map((link) => (
              <a key={link.label} href={link.href} {...external}>
                {link.label}
                <ExternalIcon className="ex" />
              </a>
            ))}
          </div>

          <div className="ft-col">
            <b>Get in touch</b>
            <p>{f.contact}</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {booking.mode === "calendar" && (
              <a href={booking.url} {...external}>
                Book a call
                <ExternalIcon className="ex" />
              </a>
            )}
            <a href={profile.resumeUrl} download="Tanush-Singhal-Resume.pdf">
              Download resume
            </a>
          </div>
        </div>

        <FooterName />

        <div className="ft-bar">
          <span>
            &copy; {new Date().getFullYear()} {profile.name}
          </span>
          <VisitorCounter />
          <a href="#hero" className="ft-top">
            Back to top <span aria-hidden>&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
