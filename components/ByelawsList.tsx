"use client";

import { useMemo, useState } from "react";
import { SECTIONS } from "@/lib/byelaws";

/** Searchable rule list. Page chips open the PDF at that page, for residents who have the code. */
export function ByelawsList({ resident }: { resident: boolean }) {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();

  const sections = useMemo(
    () =>
      SECTIONS.map((s) => ({
        ...s,
        rules: needle ? s.rules.filter((r) => `${r.title} ${r.text}`.toLowerCase().includes(needle)) : s.rules,
      })).filter((s) => s.rules.length > 0),
    [needle],
  );
  const count = sections.reduce((n, s) => n + s.rules.length, 0);

  return (
    <>
      <div className="bl-search">
        <input
          type="search"
          inputMode="search"
          placeholder="Search the rules, e.g. parking, pets, leak"
          aria-label="Search the byelaws"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {needle && <p className="muted small" aria-live="polite">{count === 0 ? `Nothing matches “${q}”.` : `${count} matching ${count === 1 ? "rule" : "rules"}`}</p>}
      </div>

      {sections.map((s, i) => (
        <details key={s.id} className="card bl-section" open={needle ? true : i === 0}>
          <summary>
            <span>
              <span className="bl-title">{s.title}</span>
              <span className="bl-blurb">{s.blurb}</span>
            </span>
            <span className="bl-count">{s.rules.length}</span>
          </summary>
          {s.image && (
            <figure className="bl-fig">
              <a href={s.image.src} target="_blank" rel="noopener noreferrer" aria-label="Open the pamphlet full size">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image.src} alt={s.image.alt} width={s.image.w} height={s.image.h} loading="lazy" decoding="async" />
              </a>
              <figcaption className="muted small">{s.image.caption}</figcaption>
            </figure>
          )}
          <ul className="bl-rules">
            {s.rules.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <div className="bl-cites">
                  {r.page !== undefined &&
                    (resident ? (
                      <a className="bl-page" href={`/api/byelaws#page=${r.page}`} target="_blank" rel="noopener noreferrer">
                        Byelaws, page {r.page}
                      </a>
                    ) : (
                      <span className="bl-page bl-page-plain">Byelaws, page {r.page}</span>
                    ))}
                  {r.notice && <span className="bl-page bl-gbm">{r.notice}</span>}
                  {r.gbm && <span className="bl-page bl-gbm">{r.gbm}</span>}
                  {r.book && (
                    <a className="bl-page bl-book" href="#rulebook">
                      Rule Book: {r.book.split(";")[0]}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </>
  );
}
