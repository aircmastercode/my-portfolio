"use client";

import { useVisitorCount } from "@/hooks/useVisitorCount";

// "123 profile viewers" for the footer. It renders nothing until the count
// arrives, and nothing at all when the counter's storage is not set up.
export default function VisitorCounter() {
  const { counts, loading } = useVisitorCount();
  if (loading || !counts?.configured) return null;

  return (
    <span className="ft-visits" title={`${counts.total.toLocaleString()} total page views`}>
      <i aria-hidden />
      <b>{counts.unique.toLocaleString()}</b> profile viewers
    </span>
  );
}
