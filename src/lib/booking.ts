import { profile } from "@/data/profile";

// How "Book a call" works right now.
//   calendar: the Cal.com page exists, so the button opens the calendar.
//   email:    there is no Cal.com page, so the button opens an email draft.
// The site decides by asking Cal.com for the page, so creating the page later
// switches the button over without a code change.
export type Booking = { mode: "calendar" | "email"; url: string };

// How often the check is repeated. The home page is rebuilt on the same
// schedule (`revalidate` in `src/app/page.tsx`), so keep the two in step.
const RECHECK_SECONDS = 600;

const calUrl = profile.calLink ? `https://cal.com/${profile.calLink}` : "";
const mailUrl =
  `mailto:${profile.email}` +
  `?subject=${encodeURIComponent(`Call with ${profile.name}`)}` +
  `&body=${encodeURIComponent(`Hi ${profile.name.split(" ")[0]},\n\nI'd like to set up a call. A few times that work for me:\n\n`)}`;

let cached: { booking: Booking; at: number } | null = null;

export async function getBooking(): Promise<Booking> {
  if (cached && Date.now() - cached.at < RECHECK_SECONDS * 1000) return cached.booking;

  let booking: Booking = calUrl ? { mode: "calendar", url: calUrl } : { mode: "email", url: mailUrl };
  if (calUrl) {
    try {
      // Cal.com answers 404 for a page that does not exist. Only that answer
      // switches the calendar off. Anything else, such as a refusal to serve
      // an automated request or a network error, leaves it on.
      const res = await fetch(calUrl, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; portfolio-booking-check)" },
        next: { revalidate: RECHECK_SECONDS },
        signal: AbortSignal.timeout(6000),
      });
      if (res.status === 404) booking = { mode: "email", url: mailUrl };
    } catch {
      // Could not reach Cal.com from here: keep the calendar.
    }
  }

  cached = { booking, at: Date.now() };
  return booking;
}
