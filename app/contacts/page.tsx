import type { Metadata } from "next";
import { cookies } from "next/headers";
import { CONTACT, SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Emergency } from "@/components/Emergency";
import { UnlockForm } from "@/components/UnlockForm";
import { COOKIE, isConfigured, tokenValid } from "@/lib/auth";
import { SECURITY, SERVICES, fmtPhone } from "@/lib/association";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contacts" };

export default async function Contacts() {
  const jar = await cookies();
  const resident = tokenValid(jar.get(COOKIE)?.value);

  return (
    <div className="page">
      <SiteHeader current="contacts" />

      <header className="intro">
        <p className="eyebrow">Who to call</p>
        <h1 className="intro-title">Contacts</h1>
        <p className="muted">The maintenance office first, then the trades residents use, the 24/7 security desk and the national helplines.</p>
      </header>

      <section className="card help" aria-labelledby="help-title">
        <p className="eyebrow">Something needs fixing?</p>
        <h2 id="help-title">Start with the maintenance office</h2>
        <p className="muted">
          For any issue in your flat or the common areas, owners and tenants alike can reach {CONTACT.name}, our {CONTACT.role.toLowerCase()}.
        </p>
        <div className="help-person">
          <p className="contact-name">{CONTACT.name}</p>
          <p className="contact-role">{CONTACT.role}</p>
          <p className="contact-phone">{CONTACT.phone}</p>
        </div>
        <div className="contact-actions">
          <a className="btn" href={`tel:${CONTACT.tel}`}>Call</a>
          <a className="btn btn-ghost" href={`https://wa.me/${CONTACT.tel.slice(1)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <p className="muted small help-off"><strong>Thursday is {CONTACT.name.split(" ")[0]}’s weekly off.</strong> Raise any Mana Jardin maintenance issue with {CONTACT.name} and he will address it.</p>
        <p className="help-quiet"><strong>Silent Hours, 1 pm to 3 pm:</strong> no loud or noisy work.</p>
      </section>

      <section className="card svc" aria-labelledby="svc-title">
        <p className="eyebrow">Fixing things in your flat</p>
        <h2 id="svc-title">Service contacts</h2>
        <p className="muted">
          Residents arrange plumbers, electricians, carpenters and other trades directly. You can also ask the Issue register WhatsApp group for
          references and recommendations from fellow residents.
        </p>
        {resident ? (
          <>
            <ul className="svc-list">
              {SERVICES.map((v) => (
                <li key={v.trade} className="svc-item">
                  <div className="svc-top">
                    <div>
                      <span className="person-label">{v.trade}</span>
                      <span className="person-name">{v.name}</span>
                    </div>
                    <a className="call" href={`tel:+91${v.phone}`} aria-label={`Call ${v.name}, ${fmtPhone(v.phone)}`}>
                      <span>{fmtPhone(v.phone)}</span>
                    </a>
                  </div>
                  <p className="muted small">{v.note}</p>
                </li>
              ))}
            </ul>
            <div className="svc-sec">
              <p className="person-label">Security, 24/7</p>
              <p className="muted small">For any security issue late at night, call the security desk.</p>
              <div className="contact-actions">
                <a className="btn" href={`tel:+91${SECURITY.mobile}`}>Mobile {fmtPhone(SECURITY.mobile)}</a>
                <a className="btn btn-ghost" href={`tel:${SECURITY.landline}`}>Landline {SECURITY.landline}</a>
              </div>
              <p className="muted small">From any flat intercom, dial <strong>{SECURITY.intercom}</strong>.</p>
            </div>
          </>
        ) : (
          <div className="locked">
            <p className="muted">The plumber’s and electrician’s numbers and the 24/7 security desk are shown to residents only.</p>
            {isConfigured() ? <UnlockForm cta="Show service contacts" /> : null}
            <p className="muted small">Same code as the water ledger. No code? Ask the maintenance office.</p>
          </div>
        )}
      </section>

      <Emergency onContacts />

      <SiteFooter />
    </div>
  );
}
