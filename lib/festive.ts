"use client";

import { useEffect, useState } from "react";

// Automatically revert festive Christmas logo & favicon 48 hours after 2026-12-24T15:50:00+05:30.
export const FESTIVE_END_TIMESTAMP = Date.parse("2026-12-26T15:50:00+05:30");

export function useIsFestiveActive(): boolean {
  const [isFestive, setIsFestive] = useState(true);

  useEffect(() => {
    const remaining = FESTIVE_END_TIMESTAMP - Date.now();
    const timer = window.setTimeout(
      () => setIsFestive(false),
      Math.max(0, remaining)
    );

    return () => window.clearTimeout(timer);
  }, []);

  return isFestive;
}
