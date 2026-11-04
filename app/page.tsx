import type { Metadata } from "next";
import { SiteFooter, CONTACT } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Emergency } from "@/components/Emergency";
import { DEPARTMENTS, OFFICERS } from "@/lib/association";
import { ADDRESS, LIBRARY, PHOTOS } from "@/lib/community";
import { today } from "@/lib/today";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { absolute: "Mana Jardin · Apartment complex, Bengaluru" } };

// Small line icons for the directory, drawn on a 24px grid.
const ICON: Record<string, string> = {
  events: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 9 2 2 4-4",
  contacts: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z",
  committee: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.3c1.8.9 3 2.8 3 5.7",
  water: "M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11Z",
  byelaws: "M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm8 0v5h5M9 13h7M9 17h5",
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON[name]} />
    </svg>
  );
}

export default function Home() {
  const t = today();
  const ev = t.event;

  const directory = [
    { href: "/events", icon: "events", title: "Event corner", note: ev ? `${ev.upcoming ? "Next" : "Latest"}: ${ev.event.title}` : "Festivals and get-togethers" },
    { href: "/contacts", icon: "contacts", title: "Contacts", note: "Maintenance, trades and 24/7 security" },
    { href: "/committee", icon: "committee", title: "Committee", note: `${OFFICERS.length} office bearers, ${DEPARTMENTS.length} departments` },
    { href: "/water", icon: "water", title: "Water ledger", note: "Your flat’s monthly use and bill share" },
    { href: "/byelaws", icon: "byelaws", title: "Byelaws", note: "The rules in plain words, with sources" },
  ];

  return (
    <div className="page">
      <SiteHeader current="home" />

      <section className="hero home-hero" aria-labelledby="home-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mj-flower-clear-384.png" alt="" className="hero-bloom" width={270} height={384} />
        <p className="hero-kicker">Apartment complex · G+4 · Bengaluru</p>
        <h1 id="home-title" className="home-title">Mana Jardin</h1>
        <p className="hero-lede">
          140 flats, ground plus four floors, set among gardens on HN Halli Lake Road, off Sarjapur Road. Home to owners and tenants.
        </p>

        <div className="today" aria-label={`Today at Mana Jardin, ${t.weekday} ${t.dateLabel}`}>
          <p className="today-head">
            <span>Today</span>
            <span className="today-date">{t.weekday}, {t.dateLabel}</span>
          </p>
          <ul>
            <li className={t.waste.dryToday ? "today-on" : undefined}>
              <span className="today-dot" aria-hidden="true" />
              <span>
                {t.waste.text}
                <small>Bins out around 9 am, never the night before</small>
              </span>
            </li>
            <li className={t.silent.state === "now" ? "today-on" : undefined}>
              <span className="today-dot" aria-hidden="true" />
              <span>
                {t.silent.text}
                <small>No loud or noisy work. Fine ₹200, then ₹500</small>
              </span>
            </li>
            {ev && (
              <li>
                <span className="today-dot" aria-hidden="true" />
                <span>
                  <a href="/events">{ev.upcoming ? "Coming up" : "Last celebrated"}: {ev.event.title}</a>
                  <small>{ev.event.when}</small>
                </span>
              </li>
            )}
          </ul>
        </div>

        <div className="hero-actions">
          <a className="btn" href={`tel:${CONTACT.tel}`}>Call maintenance</a>
          <a className="btn btn-on-dark" href="/contacts">All contacts</a>
        </div>
      </section>

      <nav className="directory" aria-label="Sections">
        {directory.map((d) => (
          <a key={d.href} href={d.href} className="dir-tile">
            <span className="dir-icon"><Icon name={d.icon} /></span>
            <span className="dir-text">
              <span className="dir-title">{d.title}</span>
              <span className="dir-note">{d.note}</span>
            </span>
            <span className="dir-arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </nav>

      <Emergency />

      <section className="look" aria-labelledby="look-title">
        <div className="look-head">
          <p className="eyebrow">A look around</p>
          <h2 id="look-title">Pool, courts and gardens</h2>
        </div>
        <ul className="look-strip">
          {PHOTOS.map((p, i) => (
            <li key={p.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
            </li>
          ))}
        </ul>
        <p className="muted small look-credit">Photos from Mana Jardin’s Google Maps listing, taken by residents and visitors. Swipe to see more.</p>
      </section>

      <section className="card lib" aria-labelledby="lib-title">
        <p className="eyebrow">Free for every child at Mana Jardin</p>
        <h2 id="lib-title">Mana Jardin Children’s Library</h2>
        <p className="muted lib-lede">
          Our own library, in the Yoga Room. Your child picks a book, takes it home and brings it back when done. No fee, no test at the end, no catch.
          Owners’ children and tenants’ children are equally welcome.
        </p>
        <ul className="lib-facts">
          {LIBRARY.facts.map((f) => (
            <li key={f.big}>
              <span className="lib-big">{f.big}</span>
              <span className="lib-small">{f.small}</span>
            </li>
          ))}
        </ul>
        <div className="lib-pics">
          {LIBRARY.photos.map((p, i) => (
            <div key={p.src} className={i === 0 ? "lib-wide" : i === 1 ? "lib-tall" : undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
        <p className="lib-lede">
          A shelf of stories beats another evening of screens. Take your child to the Yoga Room this week, let them choose the book that catches their
          eye, and ask about it at dinner.
        </p>
        <div className="lib-cta">
          <a className="btn btn-block" href={LIBRARY.join} target="_blank" rel="noopener noreferrer">Make your child’s library card</a>
          <a className="btn btn-ghost btn-block" href={LIBRARY.site} target="_blank" rel="noopener noreferrer">Visit library.msrx.co.in</a>
        </div>
        <p className="muted small">A parent fills in the card form in about a minute.</p>
      </section>

      <section className="card">
        <p className="eyebrow">Find us</p>
        <h2>Address</h2>
        <address className="addr">
          {ADDRESS.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </address>
        <a className="btn btn-ghost maps" href={ADDRESS.maps} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </section>

      <SiteFooter />
    </div>
  );
}
