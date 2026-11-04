import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="page">
      <SiteHeader />
      <article className="card legal">
        <p className="eyebrow">Last updated {updated}</p>
        <h1 className="legal-title">{title}</h1>
        {children}
      </article>
      <SiteFooter />
    </div>
  );
}
