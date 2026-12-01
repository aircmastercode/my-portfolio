import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Fraunces, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

// Classic editorial display serif (variable, optical sizing) + an expressive
// single-weight italic serif for accents. The 2026 serif-revival pairing.
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const url = "https://tanushsinghal.com";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: `${profile.name} — ${profile.roleLine}`,
  description: profile.intro,
  keywords: [
    profile.name,
    "Backend Engineer",
    "AI Engineer",
    "Software Engineer",
    "Portfolio",
    "BITS Pilani",
  ],
  authors: [{ name: profile.name, url: profile.socials.linkedin }],
  openGraph: {
    title: `${profile.name} — ${profile.roleLine}`,
    description: profile.tagline,
    url,
    siteName: `${profile.name} · Portfolio`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.roleLine}`,
    description: profile.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.roleLine,
  description: profile.intro,
  url,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  // Only a degree makes someone an alumnus. A certificate is listed as a credential.
  alumniOf: profile.education
    .filter((e) => e.kind === "degree")
    .map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.school,
    })),
  hasCredential: profile.education
    .filter((e) => e.kind === "certificate")
    .map((e) => ({
      "@type": "EducationalOccupationalCredential",
      name: e.degree,
      recognizedBy: { "@type": "CollegeOrUniversity", name: e.school },
    })),
  sameAs: [profile.socials.linkedin, profile.socials.github, profile.socials.medium],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${sans.variable} ${mono.variable} ${display.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          // Escaping "<" keeps profile text from ever closing the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
