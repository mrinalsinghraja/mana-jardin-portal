import type { Metadata } from "next";
import { cookies } from "next/headers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { UnlockForm } from "@/components/UnlockForm";
import { COOKIE, isConfigured, tokenValid } from "@/lib/auth";
import { EVENTS, sortEvents } from "@/lib/events";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Event corner" };

export default async function Events() {
  const jar = await cookies();
  const resident = tokenValid(jar.get(COOKIE)?.value);
  const list = sortEvents(EVENTS);

  return (
    <div className="page">
      <SiteHeader current="events" />

      <header className="intro">
        <p className="eyebrow">Event corner</p>
        <h1 className="intro-title">Life at Mana Jardin</h1>
        <p className="muted">Festivals and get-togethers the community has celebrated, newest first, with anything coming up at the top.</p>
      </header>

      <ol className="timeline">
        {list.map(({ event: e, upcoming }) => (
          <li key={e.id} className="tl-item">
            <article className="card event">
              {e.photo && (
                <a className="event-photo" href={e.photo.src} target="_blank" rel="noopener noreferrer" aria-label={`Open the photo of ${e.title} full size`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.photo.src} alt={e.photo.alt} width={e.photo.w} height={e.photo.h} loading="lazy" decoding="async" />
                </a>
              )}
              <div className="event-body">
                <span className={upcoming ? "ev-chip ev-up" : "ev-chip"}>{upcoming ? "Coming up" : "Celebrated"}</span>
                <h2>{e.title}</h2>
                <p className="event-when">{e.when}{e.where ? ` · ${e.where}` : ""}</p>
                <p className="muted">{e.text}</p>
              </div>
              {e.groupPhoto && (
                <div className="event-group">
                  {resident ? (
                    <a href={`/api/event-photo/${e.groupPhoto.name}`} target="_blank" rel="noopener noreferrer" aria-label="Open the group photo full size">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/api/event-photo/${e.groupPhoto.name}`} alt={e.groupPhoto.alt} width={e.groupPhoto.w} height={e.groupPhoto.h} loading="lazy" decoding="async" />
                    </a>
                  ) : (
                    <div className="locked">
                      <p className="muted small">The group photo shows many residents and children, so it is shown to residents only.</p>
                      {isConfigured() ? <UnlockForm cta="Show the group photo" /> : null}
                    </div>
                  )}
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>

      <SiteFooter />
    </div>
  );
}
