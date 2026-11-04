import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ByelawsList } from "@/components/ByelawsList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { UnlockForm } from "@/components/UnlockForm";
import { COOKIE, isConfigured, tokenValid } from "@/lib/auth";
import { ALL_RULES, BYELAWS_PAGES, GLANCE, RULEBOOK_FILE } from "@/lib/byelaws";
import { ASSOCIATION_NAME } from "@/lib/community";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Byelaws", robots: { index: false, follow: false } };

export default async function Byelaws() {
  const jar = await cookies();
  const resident = tokenValid(jar.get(COOKIE)?.value);

  return (
    <div className="page">
      <SiteHeader subtitle="Byelaws" current="byelaws" />

      <section className="bl-intro" aria-labelledby="bl-title">
        <p className="eyebrow">{ASSOCIATION_NAME}</p>
        <h1 id="bl-title" className="legal-title">The rules we live by</h1>
        <p className="muted">
          These rules apply to every owner and tenant. This page puts {ALL_RULES.length} of the rules that touch daily life into plain words. Each one
          names where it is written: a page of the registered byelaws, or a heading in the Mana Jardin Rule Book.
        </p>
      </section>

      <section className="bl-new" aria-labelledby="new-title">
        <p className="eyebrow">New since the June 2026 meetings</p>
        <h2 id="new-title">Silent Hours and the Sink Fund penalty</h2>
        <ul>
          <li><strong>Silent Hours are 1 pm to 3 pm, every day.</strong> A poll will confirm the timing.</li>
          <li>Breaking them is a fine of <strong>₹200</strong> the first time and <strong>₹500</strong> for repeats, added to the flat’s maintenance bill. Paying does not let the work continue: it must stop immediately.</li>
          <li>Late payment of the <strong>Sink Fund</strong> carries a penalty from <strong>1 July 2026</strong>, on the same structure as the Maintenance Fund.</li>
        </ul>
        <p className="muted small">Decisions of the GBM on 14 June and the AGM on 21 June 2026. They apply to all residents.</p>
      </section>

      <p className="bl-note">
        The Rule Book is the practical guide (pool, gym, clubhouse, gate, parking, power backup). It says that if it ever disagrees with the byelaws,
        the byelaws prevail.
      </p>

      <section className="card" aria-label="Key numbers">
        <p className="eyebrow">At a glance</p>
        <ul className="bl-glance">
          {GLANCE.map((g) => (
            <li key={g.big}>
              <span className="bl-big">{g.big}</span>
              <span className="bl-small">{g.small}</span>
            </li>
          ))}
        </ul>
      </section>

      <ByelawsList resident={resident} />

      <section className="card bl-verify" id="verify" aria-labelledby="verify-title">
        <p className="eyebrow">Check it yourself</p>
        <h2 id="verify-title">The registered byelaws</h2>
        <p className="muted">
          The summaries above are for convenience. If a rule matters to you, read the original: {BYELAWS_PAGES} pages, as registered, covering the
          memorandum, the rules and regulations and the rules of conduct.
        </p>
        {resident ? (
          <a className="btn btn-block" href="/api/byelaws" target="_blank" rel="noopener noreferrer">Open the byelaws (PDF)</a>
        ) : (
          <div className="locked">
            <p className="muted small">The document is shown to residents only. Enter the residents’ code once; this phone remembers it.</p>
            {isConfigured() ? <UnlockForm cta="Show the byelaws" /> : null}
            <p className="muted small">Same code as the water ledger. No code? Ask the maintenance office.</p>
          </div>
        )}
        <h3 id="rulebook">The Rule Book</h3>
        <p className="muted">
          The Rule Book is on ApnaComplex, in the Society Document Repository, filed under Rules and Regulations as
          <strong> {RULEBOOK_FILE}</strong> (“mana jardin rule book”, 44 KB, uploaded on 6 March 2019). The same list also holds the maid and
          driver hiring note, the post and courier handling note and the swimming pool guidelines, uploaded in May 2017.
        </p>
        {resident ? (
          <figure className="bl-evidence">
            <a href="/api/rulebook-evidence" target="_blank" rel="noopener noreferrer" aria-label="Open the screenshot full size">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/api/rulebook-evidence" alt="ApnaComplex Society Document Repository listing MANA_JARDIN_RULE_BOOK.docx under Rules and Regulations, uploaded 06-March-2019" width={1600} height={645} loading="lazy" />
            </a>
            <figcaption className="muted small">
              Screenshot of apnacomplex.com/docs/get_documents/, cropped to the document list. Tap to enlarge. It is the proof of where the Rule Book is kept.
            </figcaption>
          </figure>
        ) : (
          <p className="muted small">A screenshot of the ApnaComplex listing is shown to residents with the code.</p>
        )}
        <p className="muted small">
          The Rule Book was written when the 2018-19 committee was in office. Its timings and charges may have changed since, so ask the maintenance
          office if you are unsure. Drafting notes left inside it, such as a suggested clubhouse price and a question about liquor, are not shown here.
        </p>
        <p className="muted small">
          About the byelaws PDF: the signature sheets at the end of the original list owners’ names and phone numbers, so they are left out of this copy. This is a scan of
          the registered document, compressed to open quickly on a phone. The association’s own signed copy is the authoritative one, and the
          general body can change the byelaws, so ask the maintenance office if something looks out of date.
        </p>
      </section>

      <SiteFooter />
    </div>
  );
}
