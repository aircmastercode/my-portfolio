import { profile } from "@/data/profile";
import type { Booking } from "@/lib/booking";
import InView from "@/components/site/InView";
import ContactActions from "@/components/site/ContactActions";

// "/in/tanushsinghal" from "https://www.linkedin.com/in/tanushsinghal/".
const pathOf = (url: string) => new URL(url).pathname.replace(/\/$/, "");

// Contact: the closing call to action. `booking` says whether the main button
// opens the calendar or an email draft (see `src/lib/booking.ts`).
export default function Contact({ booking }: { booking: Booking }) {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
    { label: "LinkedIn", value: pathOf(profile.socials.linkedin), href: profile.socials.linkedin, external: true },
    { label: "GitHub", value: pathOf(profile.socials.github), href: profile.socials.github, external: true },
  ];

  return (
    <InView as="section" id="contact" className="sec">
      <div className="wrap">
        <div className="cta rv">
          <span className="eb">10 / Contact</span>
          <h2 className="sec-title">
            Hiring, collaborating, or just curious? <span className="hl">Let&apos;s talk.</span>
          </h2>
          <p className="cta-text">
            I&apos;m {profile.availabilitySentence}.{" "}
            {booking.mode === "calendar"
              ? "Book a slot and my calendar handles the rest, or ask my AI twin anything first."
              : "Send me a few times that suit you and I'll set up the call, or ask my AI twin anything first."}
          </p>

          <ContactActions booking={booking} />

          <div className="cta-links">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="eb">{link.label}</span>
                <b>{link.value}</b>
              </a>
            ))}
          </div>
        </div>
      </div>
    </InView>
  );
}
