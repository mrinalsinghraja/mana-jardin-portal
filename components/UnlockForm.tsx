"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Residents' code form. On success the page re-renders with the unlocked content. */
export function UnlockForm({ cta = "Unlock", autoFocus = false }: { cta?: string; autoFocus?: boolean }) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Something went wrong. Try again.");
    } catch {
      setError("No connection. Check your internet and try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="gate-form">
      <label htmlFor="code" className="sr">Residents’ code</label>
      <input
        id="code"
        name="code"
        type="password"
        inputMode="text"
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        placeholder="Residents’ code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "err" : undefined}
        autoFocus={autoFocus}
      />
      <button type="submit" className="btn btn-block" disabled={busy || !code.trim()}>{busy ? "Checking…" : cta}</button>
      {error && <p id="err" role="alert" className="error">{error}</p>}
    </form>
  );
}
