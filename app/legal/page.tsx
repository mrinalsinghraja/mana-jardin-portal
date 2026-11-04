import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Legal notice", robots: { index: false, follow: false } };

export default function Legal() {
  return (
    <LegalPage title="Legal notice" updated="4 November 2026">
      <dl className="legal-dl">
        <dt>Site</dt>
        <dd>Mana Jardin community portal and water ledger, www.mj.msrx.co.in</dd>
        <dt>Operator</dt>
        <dd>Mrinal Singh Raja, an individual, under the brand “MSRX” (not a company)</dd>
        <dt>Purpose</dt>
        <dd>A free, non-commercial information portal for the Mana Jardin community and the Mana Jardin Apartment Owners Association. No advertising and no payments.</dd>
        <dt>Data source</dt>
        <dd>The Mana Jardin Apartment Owners Association: committee list, monthly flat water-meter readings and bill figures</dd>
        <dt>Bills</dt>
        <dd>Issued by the association. Figures on this site are for information and do not replace the association’s bill.</dd>
        <dt>Address</dt>
        <dd>Mana Jardin Apartment, HN Halli Lake Road, near Radha Reddy Layout, Sarjapur Road, Bengaluru, Karnataka, India 560035</dd>
        <dt>Maintenance office</dt>
        <dd>Maintenance Manager, <a href="tel:+919000000000">+91 90000 00000</a></dd>
        <dt>Site and grievances</dt>
        <dd><a href="mailto:mrinalsinghraja@gmail.com">mrinalsinghraja@gmail.com</a></dd>
        <dt>Law</dt>
        <dd>Laws of India; exclusive jurisdiction of the courts at Bengaluru, Karnataka</dd>
        <dt>Liability</dt>
        <dd>Zero liability; see the <a href="/terms">terms of use</a>.</dd>
        <dt>Trademarks</dt>
        <dd>The Mana Jardin name and flower mark belong to their owners and are used here for the residents’ own community page.</dd>
      </dl>
    </LegalPage>
  );
}
