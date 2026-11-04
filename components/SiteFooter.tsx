import { MsrxLogo } from "./Logo";

export const CONTACT = {
  name: "Sample Manager",
  role: "Maintenance Manager",
  phone: "+91 90000 00000",
  tel: "+919000000000",
};

export function ContactCard() {
  return (
    <div className="contact">
      <p className="eyebrow">Questions about readings or bills</p>
      <p className="contact-name">{CONTACT.name}</p>
      <p className="contact-role">{CONTACT.role}, Mana Jardin</p>
      <p className="contact-phone">{CONTACT.phone}</p>
      <div className="contact-actions">
        <a className="btn" href={`tel:${CONTACT.tel}`}>Call</a>
        <a className="btn btn-ghost" href={`https://wa.me/${CONTACT.tel.slice(1)}`} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function SiteFooter({ updated }: { updated?: string }) {
  return (
    <footer className="site-foot">
      <ContactCard />
      <nav className="foot-links" aria-label="Site">
        <a href="/events">Events</a>
        <a href="/contacts">Contacts</a>
        <a href="/committee">Committee</a>
        <a href="/byelaws">Byelaws</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/legal">Legal notice</a>
        <a href={`tel:${CONTACT.tel}`}>Contact</a>
      </nav>
      <div className="foot-credit">
        <MsrxLogo size={16} uid="foot" />
        <span>
          Made by <strong>MSRX</strong> for Mana Jardin residents{updated ? ` · data updated ${updated}` : ""}
        </span>
      </div>
      <p className="foot-fine">
        For information only. Readings are taken by hand and bills are issued by the association. Provided without warranties of
        any kind; MSRX and Mrinal Singh Raja accept zero liability for its use.
      </p>
    </footer>
  );
}
