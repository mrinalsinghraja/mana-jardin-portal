import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { UnlockForm } from "./UnlockForm";

export function Gate({ configured }: { configured: boolean }) {
  return (
    <div className="page gate-page">
      <SiteHeader subtitle="Water ledger" current="water" />
      <main className="gate">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mj-flower-256.png" alt="" width={104} height={104} className="gate-flower" />
        <p className="eyebrow">Residents only</p>
        <h1 className="gate-title">Water ledger</h1>
        <p className="gate-lede">Your flat’s monthly water use, the building’s trend and how the bill is shared. Enter the residents’ code once on this phone; it stays unlocked.</p>
        {configured ? (
          <UnlockForm cta="Open the ledger" autoFocus />
        ) : (
          <p className="error" role="alert">The ledger is not switched on yet. Please check back soon.</p>
        )}
        <p className="gate-help">No code yet? Ask the maintenance office, details below.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
