// Line icons and the two card illustrations. All drawn for this site in one
// style: ink outlines, round joins and flat fills from the site palette.

const INK = "#151515";
const TAPE = "#FFD23F";
const FLAG = "#FF5A1F";
const SKY = "#DBE7FF";

type P = { className?: string };

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function DownloadIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}>
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function ExternalIcon({ className }: P) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden {...line} strokeWidth={1.5}>
      <path d="M3 9l6-6M4.5 3H9v4.5" />
    </svg>
  );
}

export function CheckIcon({ className }: P) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden {...line} strokeWidth={2.2}>
      <path d="M2.5 7.5l3 3 6-7" />
    </svg>
  );
}

export function ChevronIcon({ dir, className }: P & { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden {...line} strokeWidth={2.2}>
      <path d={dir === "left" ? "M9 2.5L4.5 7 9 11.5" : "M5 2.5L9.5 7 5 11.5"} />
    </svg>
  );
}

export function MenuIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line} strokeWidth={2.4}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line} strokeWidth={2.4}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

// A chevron for folding a panel down, or back up when `flipped`.
export function MinimizeIcon({ flipped, className }: P & { flipped?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line} strokeWidth={2.4}>
      <path d={flipped ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
    </svg>
  );
}

export function SendIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line} strokeWidth={2.2}>
      <path d="M5 12h13M12 5l7 7-7 7" />
    </svg>
  );
}

export function CalendarIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function MailIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </svg>
  );
}

export function ChatIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}>
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M8 10h8M8 13.5h5" />
    </svg>
  );
}

export function LinkIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" />
    </svg>
  );
}

// Shared outlines for the filled artwork below.
const ink = { stroke: INK, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const thin = { ...ink, strokeWidth: 2 } as const;

const SPARK = "l3 8 8 3-8 3-3 8-3-8-8-3 8-3z";
const SPARK_SM = "l2 6 6 2-6 2-2 6-2-6-6-2 6-2z";

// A chat window: a typed summary, then a spoken reply.
export function ChatIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden>
      <rect x="34" y="32" width="144" height="110" rx="12" fill={INK} />
      <rect x="28" y="26" width="144" height="110" rx="12" fill="#fff" {...ink} />
      <path d="M28 50h144" fill="none" {...thin} />
      <circle cx="44" cy="38" r="3.5" fill={FLAG} {...thin} />
      <circle cx="57" cy="38" r="3.5" fill={TAPE} {...thin} />
      <rect x="42" y="62" width="84" height="24" rx="12" fill={SKY} {...ink} />
      <path d="M54 74h44M106 74h8" fill="none" {...thin} />
      <rect x="82" y="98" width="76" height="26" rx="13" fill={INK} />
      <path
        d="M96 108v6M104 105v12M112 102v18M120 106v10M128 103v16M136 107v8M144 105v12"
        fill="none"
        stroke="#fff"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d={`M176 2${SPARK}`} fill={FLAG} {...thin} />
      <path d={`M14 84${SPARK_SM}`} fill="#fff" {...thin} />
    </svg>
  );
}

// A mortarboard resting on an open book.
export function StudyIllustration({ className }: P) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden>
      <path
        d="M34 132c22-9 44-9 66 2 22-11 44-11 66-2V84c-22-9-44-9-66 2-22-11-44-11-66-2z"
        fill="#fff"
        {...ink}
      />
      <path d="M100 86v48" fill="none" {...thin} />
      <path
        d="M48 100c13-4 26-3 38 2M48 113c13-4 26-3 38 2M114 102c12-5 25-6 38-2M114 115c12-5 25-6 38-2"
        fill="none"
        {...thin}
      />
      <path d="M100 22l58 22-58 22-58-22z" fill={TAPE} {...ink} />
      <path d="M68 54v13c0 7 14 12 32 12s32-5 32-12V54" fill="#fff" {...ink} />
      <path d="M158 44v24" fill="none" {...ink} />
      <circle cx="158" cy="74" r="6" fill={FLAG} {...ink} />
      <path d={`M24 30${SPARK_SM}`} fill={SKY} {...thin} />
    </svg>
  );
}
