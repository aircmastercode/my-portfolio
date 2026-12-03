# Tanush Singhal — Portfolio

A personal portfolio with an AI twin: a chat panel that answers questions about my work,
walks a visitor through the page, opens projects and helps set up a call.

Live at [tanushsinghal.com](https://www.tanushsinghal.com). Built with
**Next.js 16 · React 19 · Tailwind CSS 4 · Claude (Haiku 4.5)**.

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
```

The site works with no keys at all. The AI twin then says it is offline, and everything
else behaves normally.

## Settings

All of these are optional. Put them in `.env.local` for local work, and in the host's
dashboard for the live site.

| Variable | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Turns the AI twin on. |
| `NEXT_PUBLIC_CAL_LINK` | The Cal.com page that "Book a call" opens, written as `username/event`. Default: `tanushsinghal/30min`. |
| `KV_REST_API_URL` and `KV_REST_API_TOKEN` | A Redis database (Vercel KV or Upstash) for the visitor counter and the AI twin's request limits. `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` work too. |
| `RATE_LIMIT_PER_MIN`, `DAILY_REQUEST_CAP` | The AI twin's limits. Defaults: 12 messages a minute for one visitor, 1500 a day for everyone together. |

### Book a call

The site asks Cal.com whether the booking page exists, and repeats the check every ten
minutes.

- **The page exists:** "Book a call" opens the calendar in a popup.
- **It does not:** the button reads "Email me to set up a call" and opens an email draft.

So the button never leads to a dead page, and creating the Cal.com page later switches it
over without a code change. The check is in `src/lib/booking.ts`.

### Visitor counter

The footer shows how many people have viewed the site. It needs the Redis database above.
Without one the counter stays hidden.

## How the AI twin works

```
Browser ──► /api/chat ──► Claude (Haiku 4.5)
   ▲           │  checks first: request limits, message length, override attempts
   │           │  the model may ask for a page action; it is told what the visitor
   │           │  now sees, then finishes its reply in words
   │           └─ returns { text, toolCalls }
   └── carries out the toolCalls: scroll to a section, open a project,
       open the booking calendar, download the resume
```

| Part | File |
|---|---|
| Every fact on the site and in the twin's head | `src/data/profile.ts` |
| The twin's instructions and honesty rules | `src/lib/knowledge.ts` |
| The page actions it can ask for | `src/lib/tools.ts` |
| How the browser carries them out | `src/lib/agent-actions.ts` |
| Request limits | `src/lib/limits.ts` |
| The chat endpoint | `src/app/api/chat/route.ts` |
| The chat panel | `src/components/agent/AgentWidget.tsx` |

To change any content (projects, experience, links, bio), edit `src/data/profile.ts`. The
page and the AI twin both follow.

The twin is text only. An earlier version read its replies aloud. That was removed in
December 2026: with no paid voice service behind it, each visitor heard their own device's
built-in voice, which differed from one browser to the next.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx              fonts and page metadata
│  ├─ page.tsx                puts the sections in order
│  ├─ globals.css             imports the stylesheets in styles/
│  ├─ styles/                 base, site (top of page and footer), sections, twin
│  ├─ icon.svg, favicon.ico, apple-icon.png, opengraph-image.png
│  └─ api/
│     ├─ chat/                the AI twin
│     ├─ activity/            coding activity for the heatmap
│     └─ visitors/            the visitor counter
├─ components/
│  ├─ site/                   nav, footer, reading bar, proof card, section heading, icons
│  ├─ sections/               one file per section of the page
│  ├─ agent/                  the AI twin's chat panel
│  └─ ui/                     activity heatmap, visitor counter
├─ hooks/                     small React hooks
├─ data/profile.ts            the single source of content
└─ lib/                       the twin's knowledge, tools and limits; booking; page structure
```

## Checks

```bash
npm run lint        # ESLint
npx tsc --noEmit    # types
npm run build       # production build
```

## Deploy

The site is on Vercel, which builds and publishes every push to `main`.

`docs/PROJECT_PLAN.md` is the original plan. It is kept for its reasoning and is out of
date in places; the note at its top says where.
