"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getCalApi } from "@calcom/embed-react";
import { profile } from "@/data/profile";
import type { Booking } from "@/lib/booking";
import { scrollToSection } from "@/lib/agent-actions";
import { openAgent } from "@/lib/site";
import { CalendarIcon, ChatIcon, DownloadIcon, LinkIcon, MailIcon } from "@/components/site/icons";

type CalApi = Awaited<ReturnType<typeof getCalApi>>;

// The buttons in the contact section. In calendar mode "Book a call" opens
// Cal.com's popup. The button is also a plain link to the booking page, so it
// still works when the popup script is blocked or has not loaded yet.
export default function ContactActions({ booking }: { booking: Booking }) {
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const requested = useRef(false);
  // Set once Cal.com's script has loaded. Until then the popup cannot open.
  const cal = useRef<CalApi | null>(null);

  const loadCalendar = useCallback(async () => {
    if (booking.mode !== "calendar" || requested.current) return;
    requested.current = true;
    // This adds the script to the page. Its commands are only carried out once
    // the script has loaded, so wait for that before trusting the popup.
    const api = await getCalApi();
    const script = document.head.querySelector<HTMLScriptElement>('script[src*="/embed/embed.js"]');
    script?.addEventListener("load", () => {
      api("ui", { theme: "light", hideEventTypeDetails: false });
      cal.current = api;
    });
  }, [booking.mode]);

  // Opens the popup if it is ready, and says whether it did.
  const openPopup = useCallback(() => {
    if (!cal.current) return false;
    cal.current("modal", { calLink: profile.calLink });
    return true;
  }, []);

  // Fetch the popup script when it is likely to be needed: when the contact
  // section comes near the screen, or when the AI twin is opened.
  useEffect(() => {
    const el = root.current;
    if (booking.mode !== "calendar" || !el) return;
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadCalendar();
      },
      { rootMargin: "800px" }
    );
    nearby.observe(el);
    window.addEventListener("agent:open", loadCalendar);
    return () => {
      nearby.disconnect();
      window.removeEventListener("agent:open", loadCalendar);
    };
  }, [booking.mode, loadCalendar]);

  // The AI twin asks for a booking with the "agent:book" event. If the popup
  // cannot open, bring the contact section on screen instead.
  useEffect(() => {
    const onBook = () => {
      if (!openPopup()) scrollToSection("contact");
    };
    window.addEventListener("agent:book", onBook);
    return () => window.removeEventListener("agent:book", onBook);
  }, [openPopup]);

  const copyLink = async () => {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <div ref={root} className="cta-acts">
      {booking.mode === "calendar" ? (
        <a
          className="btn btn-ink"
          href={booking.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            if (openPopup()) e.preventDefault();
          }}
        >
          <CalendarIcon />
          Book a call
        </a>
      ) : (
        <a className="btn btn-ink" href={booking.url}>
          <MailIcon />
          Email me to set up a call
        </a>
      )}
      <button type="button" className="btn btn-paper" onClick={openAgent}>
        <ChatIcon />
        Ask my AI twin
      </button>
      <a className="btn btn-paper" href={profile.resumeUrl} download="Tanush-Singhal-Resume.pdf">
        <DownloadIcon />
        Download resume
      </a>
      <button type="button" className="btn btn-paper" onClick={copyLink}>
        <LinkIcon />
        {copied ? "Link copied" : "Copy site link"}
      </button>
    </div>
  );
}
