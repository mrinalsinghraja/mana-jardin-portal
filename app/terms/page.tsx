import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms", robots: { index: false, follow: false } };

export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="4 November 2026">
      <h2>Who runs it</h2>
      <p>
        The Mana Jardin community portal, including the water ledger, is made and run by Mrinal Singh Raja, an individual, under the brand “MSRX”. MSRX is not a company.
        It is offered free to the residents of Mana Jardin.
      </p>

      <h2>Who may use it</h2>
      <p>The home page is open to anyone. The water ledger and the committee’s contact details are for residents of Mana Jardin (owners and tenants) and the association’s staff. Please do not share the residents’ code, or the committee’s phone numbers, outside the community.</p>

      <h2>What the figures are</h2>
      <p>
        Usage comes from meter readings taken by hand each month by the association. The household guide, savings and cost examples are
        estimates to help you understand your use. Your actual maintenance bill is issued by the association and that bill is what counts.
        If a figure looks wrong, contact the maintenance office.
      </p>

      <h2>No warranty, and zero liability</h2>
      <p>
        To the fullest extent the law allows, the portal is provided without warranties of any kind, express or implied, including
        merchantability, fitness for a particular purpose, accuracy and non-infringement.
      </p>
      <p>
        We accept zero liability. To the fullest extent the law allows, MSRX and Mrinal Singh Raja are not liable to you or to anyone else
        for any loss, damage, cost, claim or consequence of any kind arising from the use of, or inability to use, the portal, whether
        direct or indirect and whether in contract, negligence or otherwise. You use it entirely at your own risk. The only exceptions are
        those the law does not allow to be excluded, such as fraud.
      </p>

      <h2>Changes</h2>
      <p>The portal and these terms may change at any time. The date at the top shows the latest version.</p>

      <h2>Law and courts</h2>
      <p>These terms are governed by the laws of India. The courts at Bengaluru, Karnataka have exclusive jurisdiction.</p>

      <h2>Grievances</h2>
      <p>
        Write to <a href="mailto:mrinalsinghraja@gmail.com">mrinalsinghraja@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
