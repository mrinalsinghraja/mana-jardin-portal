import type { Metadata } from "next";
import { cookies } from "next/headers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { UnlockForm } from "@/components/UnlockForm";
import { COOKIE, isConfigured, tokenValid } from "@/lib/auth";
import { DEPARTMENTS, OFFICERS, TERM, fmtPhone, type Person } from "@/lib/association";
import { AROUND, ASSOCIATION_NAME } from "@/lib/community";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Committee" };

function Reach({ person, label }: { person: Person; label?: string }) {
  return (
    <div className="person">
      <div className="person-text">
        {label && <span className="person-label">{label}</span>}
        <span className="person-name">{person.name}</span>
        <span className="person-flat">{person.flat}</span>
      </div>
      <a className="call" href={`tel:+91${person.phone}`} aria-label={`Call ${person.name}, ${fmtPhone(person.phone)}`}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
        </svg>
        <span>{fmtPhone(person.phone)}</span>
      </a>
    </div>
  );
}

export default async function Committee() {
  const jar = await cookies();
  const resident = tokenValid(jar.get(COOKIE)?.value);

  return (
    <div className="page">
      <SiteHeader current="committee" />

      <header className="intro">
        <p className="eyebrow">{ASSOCIATION_NAME}</p>
        <h1 className="intro-title">Your committee, {TERM}</h1>
        <p className="muted">
          Volunteer residents who run the association: {OFFICERS.length} office bearers and {DEPARTMENTS.length} departments, each with a primary and a
          secondary owner.
        </p>
      </header>

      <section className="card assoc" aria-label="Committee members">
        {resident ? (
          <>
            <h2 className="sub-title">Office bearers</h2>
            <div className="officers">
              {OFFICERS.map((o) => (
                <Reach key={o.role} person={o} label={o.role} />
              ))}
            </div>
            <h2 className="sub-title">Departments</h2>
            <ul className="depts">
              {DEPARTMENTS.map((d) => (
                <li key={d.name} className="dept">
                  <p className="dept-name">{d.name}</p>
                  <Reach person={d.primary} label="Primary" />
                  <Reach person={d.secondary} label="Secondary" />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="locked">
            <p className="muted">
              Names, flat numbers and phone numbers of the president, secretary, treasurer and the owners of each department
              (water, STP, security, housekeeping, power and lifts, gym, pool, CCTV, landscape) are shown to residents only.
            </p>
            {isConfigured() ? <UnlockForm cta="Show the committee" /> : null}
            <p className="muted small">Same code as the water ledger. No code? Ask the maintenance office.</p>
          </div>
        )}
      </section>

      <section className="card">
        <p className="eyebrow">Day to day</p>
        <h2>What the association looks after</h2>
        <ul className="around">
          {AROUND.map((a) => (
            <li key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <SiteFooter />
    </div>
  );
}
