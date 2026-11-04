import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy", robots: { index: false, follow: false } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy" updated="4 November 2026">
      <p>This page explains exactly what the Mana Jardin community portal (the home page and the water ledger) stores. It is short because it stores very little.</p>

      <h2>What the portal shows</h2>
      <p>
        Publicly: the community’s address, what the association looks after, and the maintenance manager’s work contact. To residents
        who have entered the residents’ code: the association committee’s names, flat numbers and phone numbers, as published by the
        association to its members.
      </p>
      <p>In the water ledger:</p>
      <p>
        Flat numbers (for example T-15) and each flat’s monthly water use in kilolitres, worked out from the meter readings the
        association takes every month. It shows no names, phone numbers or other personal details of residents, and it does not show
        whether a flat is occupied, empty or away.
      </p>

      <h2>What is stored on your phone</h2>
      <ul>
        <li><strong>An access cookie</strong> (<code>mj_water</code>) so you only enter the residents’ code once. It holds a signed token, not the code, lasts up to 400 days and renews each time you visit.</li>
        <li><strong>Your choices</strong>: light or dark mode, the flat you picked and the household details you entered (people, pets, guests, help). These stay in your browser’s local storage and are never sent to us.</li>
      </ul>
      <p>Clearing your browser’s data for this site removes all of it. You will then need the code again.</p>

      <h2>What reaches the server</h2>
      <p>
        Only the residents’ code when you type it, to check it. The site is hosted on Vercel, which keeps standard short-lived request
        logs (such as IP address and browser type) to run and protect the service. There are no analytics, no advertising, no tracking
        and no third-party cookies.
      </p>

      <h2>Bills</h2>
      <p>When monthly bill figures are published, the page shows each flat’s share, worked out from its water use. These are the same figures the association uses for its pro-rata billing.</p>

      <h2>Questions or corrections</h2>
      <p>
        For a wrong reading or a correction to the committee list, contact the maintenance office (details below). For anything about this site or this policy, write to{" "}
        <a href="mailto:mrinalsinghraja@gmail.com">mrinalsinghraja@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
