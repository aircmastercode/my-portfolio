"use client";

import type { ReactNode } from "react";
import { openAgent } from "@/lib/site";

// A button that opens the AI twin. It exists so that sections which are
// otherwise plain server-rendered markup can still have one.
export default function AgentButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={openAgent}>
      {children}
    </button>
  );
}
