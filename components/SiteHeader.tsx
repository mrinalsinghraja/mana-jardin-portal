import { MsrxLogo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["/", "home", "Home"],
  ["/events", "events", "Events"],
  ["/contacts", "contacts", "Contacts"],
  ["/committee", "committee", "Committee"],
  ["/water", "water", "Water"],
  ["/byelaws", "byelaws", "Byelaws"],
] as const;

export function SiteHeader({ subtitle = "Apartment complex", current }: { subtitle?: string; current?: "home" | "events" | "contacts" | "committee" | "water" | "byelaws" }) {
  return (
    <header className="masthead">
      <a href="/" className="mh-home" aria-label="Mana Jardin home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mj-flower-256.png" alt="" width={42} height={42} className="mh-flower" />
        <span className="mh-words">
          <span className="mh-name">Mana Jardin</span>
          <span className="mh-sub">{subtitle}</span>
        </span>
      </a>
      <div className="mh-right">
        <ThemeToggle />
        <span className="mh-msrx" title="Made by MSRX">
          <MsrxLogo size={16} uid="mh" />
        </span>
      </div>
      <nav className="mh-nav" aria-label="Main">
        {NAV.map(([href, key, label]) => (
          <a key={href} href={href} aria-current={current === key ? "page" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
