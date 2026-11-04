"use client";

import { useEffect } from "react";

/** Extends the remember-me cookie each visit so regular devices never get asked again. */
export function Renew() {
  useEffect(() => {
    fetch("/api/renew", { method: "POST" }).catch(() => {});
  }, []);
  return null;
}
