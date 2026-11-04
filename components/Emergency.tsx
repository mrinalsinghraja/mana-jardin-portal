import { CONTACT } from "./SiteFooter";
import { EMERGENCY } from "@/lib/community";

/** National helplines, public. Shown on the home page and on /contacts. */
export function Emergency({ onContacts = false }: { onContacts?: boolean }) {
  return (
    <section className="card sos" aria-labelledby="sos-title">
      <p className="eyebrow">Important contacts</p>
      <h2 id="sos-title">In an emergency, call first</h2>
      <ul className="sos-grid">
        {EMERGENCY.map((e) => (
          <li key={e.name}>
            <a className={`sos-btn sos-${e.tone}`} href={`tel:${e.number}`} aria-label={`Call ${e.name}, ${e.number}`}>
              <span className="sos-num">{e.number}</span>
              <span className="sos-name">{e.name}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="muted small">
        For anything inside Mana Jardin, also tell the 24/7 security desk (intercom 9).{" "}
        {onContacts ? (
          <>Residents see the desk’s numbers above.</>
        ) : (
          <>
            Residents see the desk’s numbers, with the plumber and electrician, on the <a href="/contacts">Contacts</a> page.
          </>
        )}{" "}
        For maintenance issues, call {CONTACT.name} on {CONTACT.phone}.
      </p>
    </section>
  );
}
