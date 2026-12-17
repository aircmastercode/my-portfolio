// Single source of truth for the portfolio content AND the AI agent's knowledge.
// Every visible section and the AI persona are derived from this file.
//
// Content rule: every number and claim below was counted in code or read from a
// document before it went on the site. Change a fact here and the page, the
// metadata and the AI twin all follow. Do not add a number that was not checked.

export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  badge: string;
  period: string;
  summary: string;
  stack: readonly string[];
  bullets: readonly string[];
  principle: string;
  links: readonly ProjectLink[];
};

// One measured fact for the card in the hero. It links to its evidence: a
// project (by id) or a section of the page.
export type Proof = {
  lead: string;
  value: string;
  unit: string;
  note: string;
  how: string;
  project?: string;
  section?: string;
};

const MEDIUM = "https://medium.com/@tanushsinghal22082004";
const BENCHMARK_ARTICLE = `${MEDIUM}/the-hidden-tax-of-ai-database-access-two-mcp-servers-two-models-20-benchmark-runs-a524169ac6a3`;
const WATCHDOG_ARTICLE = `${MEDIUM}/building-an-ai-powered-inventory-watchdog-how-i-created-a-24-7-guardian-for-e-commerce-stock-601a87096a01`;

// Selected work, newest and strongest first. `id` is what the AI twin uses to
// open a project, so keep ids stable.
const projects: readonly Project[] = [
  // Internal work at Showpad: keep to wording cleared for public use. No internal
  // system names, customers or colleagues. The status line is dated; refresh it.
  {
    id: "slack-agent",
    title: "Field Seller Agent in Slack",
    badge: "Showpad · Internship",
    period: "Aug — Nov 2026",
    summary:
      "Bringing an AI sales agent into the channels where deals are discussed. Meeting summaries land in deal channels, buyer activity threads underneath, Slack conversations are filed back as meeting notes, and the team can ask an AI assistant about an account.",
    stack: [
      "TypeScript",
      "Node.js",
      "AWS Lambda",
      "DynamoDB",
      "EventBridge",
      "SQS",
      "Slack API",
      "OAuth 2.0",
      "Angular",
    ],
    bullets: [
      "Built it end to end as the intern on the project: backend services, the web app's settings and dialogs, infrastructure changes, tests, documentation and demos. Senior engineers reviewed the code, product set the behaviour, and the multi-region routing was designed with the cloud operations team.",
      "Seven capabilities across seven repositories: connecting Slack, linking accounts to channels, AI meeting summaries, threaded alerts for 13 kinds of buyer activity, filing a Slack thread as a meeting note, an @-mention assistant with streamed, source-cited answers, and saving files.",
      "Three seconds: Slack expects an answer to every click within three seconds. The platform keeps one time budget, gives the owning service two seconds at most, and finishes anything slower afterwards while telling the person.",
      "Exactly once: queues and Slack both deliver things twice. Leases and conditional writes make sure a summary is posted once and an alert reaches each thread once.",
      "One app, two regions: each install records the workspace's home region in a table replicated across both regions, so a single Slack app can serve both. The edge router that forwards each request is designed and agreed, not yet live.",
      "Three rounds of security review, 45+ findings closed: buyers are shown by company, nothing is posted into a channel shared with another company, and the assistant sees only the asker's own messages, labelled as quotes rather than instructions.",
      "Status in mid-November 2026: the platform service has run in production in two AWS regions since late October, behind a feature flag, and account-to-channel linking is in production. The other features are approved or in review.",
    ],
    principle:
      "Reliability is a product feature. Most of the hard work was deciding what happens when something arrives twice, late, or not at all.",
    links: [],
  },
  {
    id: "expect",
    title: "EXPECT: Said ≠ Seen",
    badge: "Open source · Hackathon build",
    period: "Nov 2026",
    summary:
      "Say what you expect while you reproduce a bug in a web app. EXPECT lines up what you said with what the app actually did, then hands you the bug report and a failing test.",
    stack: ["JavaScript", "Node.js", "Playwright", "Server-Sent Events", "Docker"],
    bullets: [
      "A recorder captures every action, page snapshots, each network request and console errors. A rule-based parser turns each spoken sentence into a check and judges it against the page once it has settled.",
      "Exports a GitHub issue, a Playwright test in which every spoken sentence is an assertion, and a one-click re-run against a fixed build.",
      "Covered by 99 unit tests and 19 Playwright browser tests, including a 200-sentence parser table. It catches all 7 bugs seeded in its bundled demo shop.",
      "No runtime dependencies: the HTTP server, a reverse proxy that injects the recorder, and live updates over Server-Sent Events are written on Node.js core modules.",
      "Verdicts come from deterministic rules. No model decides a verdict.",
    ],
    principle:
      "Never dropped, never guessed at. When the page gives no evidence, the verdict is “not verified” — not a pass, not a fail.",
    links: [{ label: "Code", href: "https://github.com/aircmastercode/except-said-seen" }],
  },
  {
    id: "voice-ai",
    title: "P2P Lending Voice AI Assistant",
    badge: "1st of 50+ Teams",
    period: "Jun 2025",
    summary:
      "Led a 4-member team to 1st place at LenDenClub's Matrix Protocol AI Hackathon: a serverless voice assistant that explains peer-to-peer lending and guides a lender's first sales conversation, answering from a knowledge base.",
    stack: ["Python", "AWS Lambda", "API Gateway WebSocket", "Amazon Bedrock", "ElevenLabs", "RAG"],
    bullets: [
      "API Gateway WebSocket → Lambda → Claude 3 Haiku on Bedrock, grounding each answer in the top 3 chunks from a Bedrock Knowledge Base and streaming tokens as they are generated.",
      "Tested a robotic voice against a natural one with 5 people at the venue, and all 5 preferred the natural one. Shipped ElevenLabs speech with a static answer service that keeps the demo working if AWS is unreachable, and a detector for Hinglish.",
      "Exponential backoff with jitter on throttling. Delivered a working live demo in a 48-hour sprint and won 1st place out of 50+ teams.",
    ],
    principle: "The right unit is cost per convinced customer, not cost per minute.",
    links: [
      {
        label: "Code",
        href: "https://github.com/aircmastercode/Hackathon_Project-voicebot-core4-coders-submission",
      },
    ],
  },
  {
    id: "fraud",
    title: "AI Interview Integrity & Fraud Detection",
    badge: "APOGEE 2026 · Solo build",
    period: "Apr 2026",
    summary:
      "A voice interview platform with a layer that flags answers likely read from an AI assistant, for a recruiter to review. It never rejects a candidate on its own, and every flag carries a reason.",
    stack: ["Python", "FastAPI", "Pydantic", "SQLite", "scikit-learn", "Streamlit"],
    bullets: [
      "FastAPI backend with 26 REST endpoints, 13 Pydantic models and a 5-table SQLite store with schema migration on start-up. Incoming webhooks are verified by HMAC signature before anything is stored.",
      "Hybrid explainable scoring: linguistic signals (TF-IDF similarity, readability) and behavioural ones (latency, words per minute), fused 0.65 / 0.35 with thresholds calibrated by experience level.",
      "Deterministic flags are merged into Claude's final report by construction, so the model cannot silently drop a triggered signal.",
      "Built for a hackathon track and tested on synthetic sessions, not real candidates.",
    ],
    principle: "When a false positive costs a career, AI advises and humans decide.",
    links: [{ label: "Code", href: "https://github.com/aircmastercode/Project-Interview" }],
  },
  {
    id: "benchmark",
    title: "The Hidden Tax of AI Database Access",
    badge: "Benchmark study · Published",
    period: "Apr 2026",
    summary:
      "Same database, same four tasks, two ways to wire an LLM agent into relational data. A 20-run benchmark of two MCP servers on GPT-5.4 and Claude 4.6, measuring tokens, cost and wall-clock time.",
    stack: ["MCP", "PostgreSQL", "GPT-5.4", "Claude 4.6", "LLM evaluation"],
    bullets: [
      "Design: 4 tasks, 2 MCP servers and 2 models, each task in a fresh session plus all four in one session. 20 runs, with tokens and cost taken from the providers' own usage data.",
      "Result: the object-model server used fewer tokens in 10 of 10 matched pairs, was cheaper in 9 of 10 and faster in 8 of 10.",
      "Headline: 58.6% fewer total tokens for Claude on the four-task session (108,685 against 262,436). That is the top of the range, on multi-table workloads.",
      "Run during the Software Tree internship. The object-model server, ORMCP, is the company's product. I measured it; I did not build it.",
      "Limits, stated in the article: a single run per configuration, a small database, list pricing and two models. The prompts, schema and seed data are public so anyone can re-run it.",
    ],
    principle: "Limitations — read these before quoting the numbers.",
    links: [
      { label: "Article", href: BENCHMARK_ARTICLE },
      { label: "Prompts & data", href: "https://github.com/aircmastercode/Benchmark-Article-Resources" },
    ],
  },
  {
    id: "codeward",
    title: "CodeWard",
    badge: "Open source · MIT",
    period: "Jun 2026",
    summary:
      "A safety net for AI-generated code: a command-line tool, pre-commit hook and GitHub Action that checks new code for invented or risky packages, leaked secrets, AI-specific code smells and licence risk.",
    stack: ["Python", "pytest", "GitHub Actions", "pre-commit", "SARIF"],
    bullets: [
      "Diff-aware: only newly added dependencies and lines are scored. Package checks look at existence, age, downloads and typosquat distance on PyPI and npm.",
      "No runtime dependencies, standard library only. Reports as terminal text, JSON or SARIF 2.1.0.",
      "41 pytest tests, with ruff and pytest running in GitHub Actions on Python 3.11, 3.12 and 3.13.",
    ],
    principle: "A supply-chain tool shouldn't itself be a supply-chain risk.",
    links: [{ label: "Code", href: "https://github.com/aircmastercode/codeward" }],
  },
  {
    id: "watchdog",
    title: "Inventory Watchdog Agent",
    badge: "Software Tree · Internship",
    period: "Nov 2025",
    summary:
      "A 24/7 inventory monitor for an e-commerce database. It detects low-stock products, computes reorder quantities and emails HTML alerts, built on top of Software Tree's ORMCP server and Gilhari microservice.",
    stack: ["Python", "Flask", "LangGraph", "PostgreSQL", "MCP", "JSON-RPC"],
    bullets: [
      "No spec was given, so the first job was defining the success metrics from scratch.",
      "A Flask REST API and dashboard, a LangGraph ReAct agent with six tools for on-demand analysis, and email alerts over SMTP.",
      "Kept the LLM out of the continuous monitoring loop. A model call every cycle is slow, costly and non-deterministic, so a background thread queries stock directly and reorder quantity is a formula. The agent is used where judgment adds value.",
      "Wrote the MCP client from scratch (JSON-RPC 2.0 over HTTP with Server-Sent Events and session handling) and wrapped it as six typed tools with Pydantic-validated arguments.",
      "Written up on Medium, with a YouTube walkthrough and a podcast episode. It ran against a local PostgreSQL database: a demonstration, not a customer deployment.",
    ],
    principle:
      "Rules where you need vigilance, AI where you need judgment — decide by arithmetic, not aesthetics.",
    links: [{ label: "Article", href: WATCHDOG_ARTICLE }],
  },
  {
    id: "parcel",
    title: "Railway Parcel Management System",
    badge: "CRIS · Indian Railways",
    period: "May — Jul 2025",
    summary:
      "A full-stack system that replaces paper forms and phone calls between stations for parcel booking and tracking, built as the internship deliverable at CRIS — and audited a year later for what would break at network scale.",
    stack: ["Node.js", "Express", "Sequelize", "SQLite", "JWT", "React 18", "Docker Compose"],
    bullets: [
      "Built end to end: 42 REST endpoints across 6 modules, a 5-table schema, JWT role-based access for 3 roles, and Docker Compose deployment.",
      "Passwordless email OTP login with failover across 3 providers, and public tracking by QR code that returns only non-sensitive fields. The sender station is taken from the JWT, not the request body, so it cannot be spoofed.",
      "A working MVP, demonstrated with seed data for 7 stations. It is not a deployment across the railway network.",
      "Design study, June 2026: modelled the load of the full 7,000+ station network on paper. Throughput turned out small, about 100 writes a second at peak. The real problem was the design's own messaging: copying every update to every station would write about 3 billion rows a day. Redesigned it as an append-only event log with targeted routing.",
    ],
    principle:
      "Ask what breaks at 100× before shipping — and audit your own work like a stranger would.",
    links: [],
  },
];

export const profile = {
  name: "Tanush Singhal",
  initials: "TS",
  roleLine: "Backend & AI Engineer",
  tagline: "Build products, then prove they worked — with real numbers.",
  triple: ["Builder", "Measurer", "Finisher"],
  location: "Ghaziabad, India",
  availability: "Open to full-time SDE / AI roles from 2027 · willing to relocate",
  // The same thing as a sentence fragment, for "I'm …" in the contact section.
  availabilitySentence:
    "open to full-time SDE and AI engineering roles from 2027, and willing to relocate",
  email: "its.tanush.hq@gmail.com",
  phone: "+91-9650350920",
  resumeUrl: "/resume.pdf",
  // The Cal.com page that "Book a call" opens, written as "username/event".
  // The site checks that this page exists and uses an email draft while it
  // does not, so the button never opens a dead page. See `src/lib/booking.ts`.
  calLink: process.env.NEXT_PUBLIC_CAL_LINK || "tanushsinghal/30min",
  socials: {
    linkedin: "https://www.linkedin.com/in/tanushsinghal/",
    github: "https://github.com/aircmastercode",
    medium: MEDIUM,
  },

  // Handles for the coding activity heatmap. Leave a handle empty to hide that
  // platform: its link, its legend entry and its fetch all switch off.
  codingPlatforms: {
    github: "aircmastercode",
    leetcode: "aircmastercode",
    codeforces: "",
  } as { github: string; leetcode: string; codeforces: string },

  // The "Currently" card at the top of the page. Update when the role changes.
  current: {
    role: "AI Engineering Intern",
    company: "Showpad",
    detail:
      "building the Slack integration for its AI sales agent — six months on-site in Pune, remote since December 2026 with the internship extended to May 2027, and a pre-placement offer for a full-time role.",
  },

  // ── Top of the page ───────────────────────────────────────────────────
  // The headline is the tagline above, shortened, one sentence to a line. The
  // marked words of the last line get the highlighter.
  hero: {
    eyebrow: "Tanush Singhal · Backend & AI Engineer",
    lines: ["Build it.", "Prove it worked."],
    last: { plain: "With", marked: "real numbers." },
    lede: "I'm Tanush Singhal, a backend and AI engineer in my final year at BITS Pilani. Three internships, a first-place hackathon win, and an AI twin on this page that answers questions about all of it.",
    // The card beside the headline steps through these. Each one opens the
    // project (or section) where the number comes from. `how` says how the
    // number was arrived at; `lead` is a qualifier shown before the value.
    proofs: [
      {
        lead: "",
        value: "1st",
        unit: "of 50+ teams",
        note: "LenDenClub's Matrix Protocol AI Hackathon, leading a team of four.",
        how: "judged",
        project: "voice-ai",
      },
      {
        lead: "up to",
        value: "58.6%",
        unit: "fewer tokens",
        note: "A 20-run benchmark of two database MCP servers, on multi-table workloads.",
        how: "measured",
        project: "benchmark",
      },
      {
        lead: "",
        value: "42",
        unit: "REST endpoints",
        note: "A parcel system for railway stations, built end to end at CRIS.",
        how: "counted",
        project: "parcel",
      },
      {
        lead: "",
        value: "2",
        unit: "AWS regions in production",
        note: "The Slack platform service at Showpad, behind a feature flag.",
        how: "shipped",
        project: "slack-agent",
      },
      {
        lead: "",
        value: "99",
        unit: "unit tests",
        note: "Plus 19 browser tests, on a voice-first bug reporting tool.",
        how: "counted",
        project: "expect",
      },
      {
        lead: "",
        value: "270+",
        unit: "LeetCode problems",
        note: "148 medium and 52 hard.",
        how: "solved",
        section: "activity",
      },
    ] as readonly Proof[],
  },

  // The AI twin: a text chat that answers as Tanush from the facts in this
  // file. The system prompt quotes `greeting`, so the model does not greet twice.
  twin: {
    greeting:
      "Hi, I'm Tanush's AI twin. I answer as him, using only his verified record. Ask me anything about my work, or ask for a tour of this page.",
    // Starter questions, shown as buttons. Each one goes away once it is asked.
    starters: [
      "Give me a 20-second intro",
      "Walk me through your best project",
      "Give me a tour of this page",
      "What are you building at Showpad?",
      "Are you open to opportunities?",
      "How do I set up a call?",
    ],
    note: "An AI answering as Tanush. It can be wrong, so check key details with him.",
  },

  // The moving measuring tape under the hero.
  tape: [
    "3 internships",
    "Pre-placement offer from Showpad",
    "1st of 50+ teams",
    "2 engineering articles",
    "7 capabilities across 7 repositories",
    "Open to full-time roles from 2027",
  ],

  // The four-column strip under the tape. Keep each value under about 30
  // characters so it stays on one line on a laptop.
  facts: [
    { label: "Now", value: "AI Engineering Intern, Showpad" },
    { label: "Studying", value: "Computer Science, BITS Pilani" },
    { label: "Open to", value: "Full-time roles from 2027" },
    { label: "Based in", value: "Ghaziabad, India · will relocate" },
  ],

  // "At a glance": two context cards and three number tiles.
  glance: {
    eyebrow: "At a glance",
    title: { plain: "The proof,", marked: "up front." },
    sub: "Where I am now, and the short version in numbers.",
    stamp: ["Open to", "roles"],
    current: {
      tag: "Currently",
      title: { plain: "AI Engineering Intern at", marked: "Showpad." },
      text: "Building the Slack integration for its AI sales agent. Six months on-site in Pune, now remote, with the internship extended to May 2027. A pre-placement offer for a full-time role came out of it.",
    },
    education: {
      tag: "Education",
      title: { plain: "B.E. Computer Science at", marked: "BITS Pilani." },
      points: [
        "Pilani Campus, 2023 — 2027",
        "IIT Madras Foundational Level certificate, 2023 — 2025",
        "Data structures and algorithms, databases, operating systems, networks",
      ],
    },
    tiles: [
      {
        value: "3",
        label: "internships",
        text: "Showpad, Software Tree (USA) and CRIS, the IT arm of Indian Railways.",
      },
      {
        value: "7",
        label: "repositories, one integration",
        text: "The Slack work at Showpad: 7 capabilities across 7 repositories.",
      },
      {
        value: "2",
        label: "engineering articles",
        text: "Published on Medium, with video and podcast walkthroughs of one of them.",
      },
    ],
  },

  // The dark footer. `chip` is the outlined note under the blurb.
  footer: {
    blurb:
      "Backend-leaning software engineer and final-year Computer Science student at BITS Pilani. I build things end to end, then measure whether they worked.",
    chip: "Open to full-time roles from 2027",
    elsewhere: "The code, the writing and the full work history.",
    contact: "Hiring, collaborating or just curious? Say hello.",
  },

  intro:
    "Computer Science undergraduate at BITS Pilani and backend-leaning software engineer who delivers end-to-end. Three engineering internships — enterprise AI at Showpad, AI-agent tooling and benchmarking at Software Tree (USA), and a parcel management system at CRIS, the IT arm of Indian Railways — plus a 1st-place hackathon win out of 50+ teams. The focus: tested, reviewable code, then proof it worked with real numbers.",

  about: {
    title: { plain: "Closing the loop between building and", marked: "measuring." },
    photo: { src: "/tanush.jpg", caption: "Off-duty · Himalayas" },
    paragraphs: [
      "A builder who finishes. In every project, the interesting part is the decisions — what to build, what to cut, and how to measure whether it moved the needle. Engineering is the unfair advantage; instrumentation is what stands out.",
      "Across three internships and a hackathon win: a Slack integration for an AI sales agent that runs as a platform service in two AWS regions, a 24/7 inventory-monitoring service, a 42-endpoint parcel system for railway stations, a serverless voice assistant, and a published benchmark study. Impact isn't claimed — it's counted, qualified, and written about in public.",
      "Currently an AI Engineering Intern at Showpad, carrying the Slack integration for the company's AI Field Seller Agent from a product brief to a platform service in production — six months on-site in Pune, then an extension to May 2027 worked remotely, and a pre-placement offer for a full-time role. Final-year Computer Science student at BITS Pilani.",
    ],
    knownFor: [
      "Rebuilt a service of about 17,000 lines as a platform in about a week, after one architecture review.",
      "Published a 20-run benchmark on the hidden cost of AI database access, limitations section included.",
      "Audited my own railway parcel system a year later — the proudest feature turned out to be the biggest bottleneck.",
      "Kept the LLM out of a 24/7 monitoring loop, because a formula was the better tool for that job.",
    ],
  },

  // `kind` separates a degree from a certificate, so structured data and the
  // AI twin never present the certificate as a degree.
  education: [
    {
      school: "BITS Pilani — Pilani Campus",
      degree: "B.E. Computer Science",
      period: "2023 — 2027",
      kind: "degree",
    },
    {
      school: "IIT Madras",
      degree: "Foundational Level in Programming & Data Science · online certificate",
      period: "2023 — 2025",
      kind: "certificate",
    },
  ],

  experience: [
    {
      company: "Showpad",
      location: "Pune, India · remote since Dec 2026",
      role: "AI Engineering Intern",
      period: "Jul 2026 — Present",
      stack: [
        "TypeScript",
        "Node.js",
        "AWS Lambda",
        "API Gateway",
        "DynamoDB",
        "SQS",
        "EventBridge",
        "OAuth 2.0",
        "Slack API",
        "Vitest",
      ],
      highlights: [
        "Received a pre-placement offer (PPO) for a full-time software development role.",
        "Built the Slack integration for the company's AI Field Seller Agent end to end — research, proof of concept, backend services, web app settings, infrastructure, tests and documentation: 7 capabilities across 7 repositories in TypeScript and Node.js on AWS (Lambda, API Gateway, DynamoDB, SQS, EventBridge).",
        "Rebuilt a first service of about 17,000 lines as an event-driven platform after an architecture review: signed webhook receivers that answer inside Slack's 3-second limit, OAuth 2.0 and OpenID Connect sign-in, and an internal messaging API, split into 15+ small merge requests for review.",
        "Deployed the platform service to production in two AWS regions behind a feature flag, and built exactly-once message posting on top of at-least-once queues using leases and DynamoDB conditional writes.",
        "Closed 45+ findings across three security reviews, wrote unit and integration tests with Vitest and Testcontainers, and set up Datadog monitors on the queue, dead-letter queue and worker errors.",
        "Worked with product, cloud operations and QA: 8 pages of architecture documentation, 8 work items handed over with test notes, and 2 demos at the company-wide weekly demo session.",
      ],
    },
    {
      company: "Software Tree, LLC",
      location: "USA · Remote",
      role: "Software Engineering Intern",
      period: "Oct 2025 — Jun 2026",
      stack: ["Python", "Flask", "LangChain", "LangGraph", "PostgreSQL", "MCP", "JSON-RPC", "Docker"],
      highlights: [
        "Built a 24/7 inventory-monitoring service in Python: a Flask REST API and dashboard backed by PostgreSQL, a LangGraph agent for on-demand analysis, a deterministic monitoring loop, reorder-quantity calculation and email alerts.",
        "Wrote a Python client for the company's MCP server (JSON-RPC 2.0 over HTTP with Server-Sent Events and session handling) and wrapped it as 6 typed tools with Pydantic-validated arguments.",
        "Designed and ran a 20-run benchmark of two database MCP servers on GPT-5.4 and Claude 4.6, instrumenting tokens, cost and latency; measured up to 58.6% fewer tokens on multi-table workloads and published the method and results on Medium.",
        "Tested 9 release iterations of a schema reverse-engineering tool on PostgreSQL, Oracle, MySQL and H2; debugged a reproducible NullPointerException to its root cause, supplied a workaround and surfaced 2 JDBC blockers.",
      ],
    },
    {
      company: "Centre for Railway Information Systems (CRIS)",
      location: "New Delhi, India",
      role: "Software Development Intern",
      period: "May 2025 — Jul 2025",
      stack: ["Node.js", "Express", "Sequelize", "SQLite", "JWT", "Docker Compose", "React"],
      highlights: [
        "Built a parcel management system for railway stations end to end: 42 REST endpoints across 6 modules in Node.js and Express over a 5-table SQLite schema, JWT role-based access for 3 roles, and Docker Compose deployment with persistent volumes.",
        "Implemented passwordless email OTP login with failover across 3 providers (Gmail → Postmark → RapidAPI), public parcel tracking by QR code that returns only non-sensitive fields, and inter-station messaging with a network-wide audit copy.",
      ],
    },
  ],

  projects,

  skills: [
    {
      group: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C/C++"],
    },
    {
      group: "Backend",
      items: [
        "REST APIs",
        "FastAPI",
        "Flask",
        "Node.js / Express",
        "OAuth 2.0 / OpenID Connect",
        "JWT",
        "Webhooks",
        "Event-driven architecture",
      ],
    },
    {
      group: "Databases & Cloud",
      items: [
        "PostgreSQL",
        "MySQL",
        "SQLite",
        "DynamoDB",
        "AWS (Lambda, API Gateway, SQS, EventBridge, S3)",
        "Amazon Bedrock",
      ],
    },
    {
      group: "Tools & Testing",
      items: [
        "Git",
        "Docker",
        "GitLab CI/CD",
        "GitHub Actions",
        "pytest",
        "Vitest",
        "Playwright",
        "Testcontainers",
        "Datadog",
      ],
    },
    {
      group: "AI",
      items: [
        "LLM agents",
        "LangChain / LangGraph",
        "RAG",
        "MCP",
        "Prompt engineering",
        "LLM evaluation",
        "AI coding tools (Cursor, Claude Code)",
      ],
    },
    {
      group: "Frontend",
      items: ["Next.js", "React", "Tailwind CSS"],
    },
  ],

  writing: [
    {
      title: "The Hidden Tax of AI Database Access",
      blurb:
        "Two MCP servers, two models, 20 benchmark runs: what it costs an AI agent to reach a relational database, in tokens, dollars and seconds.",
      tag: "Benchmark · Apr 2026",
      href: BENCHMARK_ARTICLE,
    },
    {
      title: "Building an AI-Powered Inventory Watchdog",
      blurb:
        "How a 24/7 inventory agent is put together: direct queries for monitoring, an AI agent for analysis.",
      tag: "Architecture · Nov 2025",
      href: WATCHDOG_ARTICLE,
    },
  ],

  achievements: [
    "Pre-placement offer from Showpad for a full-time software development role.",
    "1st place of 50+ teams — Matrix Protocol AI Hackathon by LenDenClub (Mumbai, Jun 2025).",
    "270+ LeetCode problems solved (148 medium, 52 hard).",
    "2 engineering articles on Medium, with YouTube and podcast walkthroughs of the inventory agent.",
  ],

  // The "how I think" statement + decision principles (classic editorial pull-quotes).
  approach: {
    // Written in pieces so the two marked words get the highlighter.
    statement: [
      { text: "Engineering is a series of " },
      { text: "decisions", marked: true },
      { text: ", not a pile of features. Build the smallest honest version, measure whether it worked, and let the " },
      { text: "number", marked: true },
      { text: " — not the aesthetics — make the call." },
    ] as readonly { text: string; marked?: boolean }[],
    principles: [
      {
        quote: "Rules where you need vigilance, AI where you need judgment.",
        context: "On keeping the LLM out of a 24/7 monitoring loop.",
      },
      {
        quote: "Ask what breaks at 100× before shipping — and audit your own work like a stranger would.",
        context: "On finding, a year later, that the proudest feature was the design's biggest bottleneck.",
      },
      {
        quote: "The right unit is cost per convinced customer, not cost per minute.",
        context: "On choosing a natural voice over a robotic one, after 5 of 5 people at the venue preferred it.",
      },
      {
        quote: "When a false positive costs a career, AI advises and humans decide.",
        context: "On a fraud-detection system that never auto-rejects a candidate.",
      },
    ],
  },

  // Personal timeline — milestones across education, work, projects, and writing.
  // Entries with the same sortKey keep the order they are written in.
  timeline: [
    {
      date: "Aug 2023",
      sortKey: "2023-08",
      title: "Started at BITS Pilani",
      subtitle: "B.E. Computer Science — Pilani Campus",
      category: "education",
    },
    {
      date: "Sep 2024",
      sortKey: "2024-09",
      title: "IIT Madras Foundational Level certificate",
      subtitle: "Programming and Data Science, an online programme taken alongside BITS",
      category: "education",
    },
    {
      date: "May 2025",
      sortKey: "2025-05",
      title: "CRIS internship begins",
      subtitle: "A parcel management system for railway stations, at the IT arm of Indian Railways",
      category: "work",
    },
    {
      date: "Jun 2025",
      sortKey: "2025-06",
      title: "1st of 50+ teams — LenDenClub hackathon",
      subtitle: "Led a 4-member team; built a serverless voice AI assistant in 48 hours",
      category: "milestone",
    },
    {
      date: "Jul 2025",
      sortKey: "2025-07",
      title: "Parcel system handed over",
      subtitle:
        "42 REST endpoints, JWT roles, OTP login with 3-provider failover and Docker Compose — a working MVP on seed data for 7 stations",
      category: "project",
    },
    {
      date: "Oct 2025",
      sortKey: "2025-10",
      title: "Software Tree internship begins",
      subtitle: "Remote Software Engineering Intern for a US data-integration company",
      category: "work",
    },
    {
      date: "Nov 2025",
      sortKey: "2025-11",
      title: "Published the Inventory Watchdog article",
      subtitle: "How a 24/7 inventory agent is built: direct queries for monitoring, an AI agent for analysis",
      category: "writing",
    },
    {
      date: "Apr 2026",
      sortKey: "2026-04",
      title: "APOGEE 2026 — interview integrity system",
      subtitle: "Hybrid explainable scoring; AI advises, humans decide",
      category: "project",
    },
    {
      date: "Apr 2026",
      sortKey: "2026-04",
      title: "Published the MCP benchmark study",
      subtitle: "20 runs, two MCP servers, two models — up to 58.6% fewer tokens on multi-table workloads",
      category: "writing",
    },
    {
      date: "Jun 2026",
      sortKey: "2026-06",
      title: "Audited the parcel system for scale",
      subtitle:
        "A design study for the 7,000+ station network: found the design's own broadcast bottleneck and redesigned it as an event log",
      category: "project",
    },
    {
      date: "Jun 2026",
      sortKey: "2026-06",
      title: "CodeWard open-sourced",
      subtitle: "A dependency-free Python tool that checks AI-generated code before it is committed",
      category: "project",
    },
    {
      date: "Jul 2026",
      sortKey: "2026-07",
      title: "Showpad internship begins",
      subtitle: "AI Engineering Intern on the Pune AI team, on-site",
      category: "work",
    },
    {
      date: "Oct 2026",
      sortKey: "2026-10",
      title: "Slack platform service in production",
      subtitle:
        "Live in two AWS regions behind a feature flag, after an architecture review and a rebuild as a platform",
      category: "milestone",
    },
    {
      date: "Nov 2026",
      sortKey: "2026-11",
      title: "EXPECT: Said ≠ Seen",
      subtitle: "A voice-first bug reporting tool with 99 unit tests and 19 browser tests, built for a hackathon",
      category: "project",
    },
    {
      date: "Present",
      sortKey: "2026-12",
      title: "Showpad internship extended",
      subtitle:
        "Extended to May 2027 and now remote, with a pre-placement offer for a full-time software development role in hand; open to full-time roles from 2027",
      category: "milestone",
    },
  ],

  // What people say. `company` matches an experience.company exactly so the
  // quote also surfaces inline under that role in the Experience section.
  testimonials: [
    {
      quote:
        "Your work during the internship has been exceptional — not just technically strong, but also thoughtful, reliable, and mature in execution. The contributions you made around ORMCP, Gilhari, JDX, LLM systems, and agent workflows stood out, and several times you operated well beyond what I'd normally expect from an intern. Your work on the Inventory Watchdog project, the related YouTube video and podcast, and the benchmark article have been outstanding. More importantly, you approached problems with curiosity, ownership, and a strong learning mindset, which has made working with you a pleasure. I genuinely believe you have a very strong profile for roles in GenAI, backend infrastructure, AI systems engineering, and intelligent usage of AI tools, and I'm confident you'll do very well wherever you go next. You've made a real impact here.",
      name: "Damodar Periwal",
      role: "President & CEO, Software Tree",
      company: "Software Tree, LLC",
      relationship: "Internship manager · USA",
    },
  ],

  // Certificates & credentials. To add one: drop the image/PDF in
  // `public/certificates/` and add an entry: { title, issuer, date, href, company }.
  // `company` (optional) links a certificate to an experience so a
  // "View certificate" link appears inline on that role.
  certificates: [] as {
    title: string;
    issuer: string;
    date: string;
    href: string;
    company: string;
  }[],
} as const;

export type Profile = typeof profile;
