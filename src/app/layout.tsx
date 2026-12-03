import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

// Three faces, each with one job:
//   Bricolage Grotesque  headlines and big numbers
//   Geist                body text and buttons
//   Geist Mono           small labels, measurements and anything code-like
const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});
const ui = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// The address the site is served from. The bare domain redirects here.
const url = "https://www.tanushsinghal.com";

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
  themeColor: "#faf8f3",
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
    <html lang="en" className={`${display.variable} ${ui.variable} ${mono.variable}`}>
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
