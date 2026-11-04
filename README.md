# Mana Jardin resident portal

A small, mobile-first website that one apartment complex in Bengaluru uses every day: who to call, what the rules are, when the garbage is collected, what festival is coming up, and how much water each flat uses.

Live at **[www.mj.msrx.co.in](https://www.mj.msrx.co.in)**. It was built by a resident, for neighbours, and is shared here as community work in case another residents' association wants to do the same.

> **Why most of it looks empty if you try it.** About half of the portal is locked behind a residents' code, on purpose: per-flat water use, the committee's phone numbers, the plumber's and security desk's numbers, the registered byelaws scan and photos of children. Those are real people's details. **This repository contains none of them.** Everything below that is locked in the live site runs here on randomly generated sample data and clearly fake contacts, so you can see how it works. The screenshots are all taken from that sample data.

## Screenshots

All taken from this repository running with sample data, on a phone-sized screen.

| Home | Contacts (locked view) | Byelaws |
| :-: | :-: | :-: |
| ![Home page with the Today panel](docs/screenshots/home.png) | ![Contacts page](docs/screenshots/contacts-locked.png) | ![Byelaws page](docs/screenshots/byelaws.png) |

### The water ledger, drawn as water

Monthly use is a row of glass tanks that fill as the page opens, with a dashed level for the building median. Floor by floor is the building in section, fed by a riser pipe. Both follow light and dark mode and stand still for anyone who has asked their phone to reduce motion.

| Tanks, light | Tanks, dark |
| :-: | :-: |
| ![Monthly tanks, light](docs/screenshots/water-tanks-light.png) | ![Monthly tanks, dark](docs/screenshots/water-tanks-dark.png) |

| Floor by floor, light | Floor by floor, dark | One flat, dark |
| :-: | :-: | :-: |
| ![Floors, light](docs/screenshots/water-floors-light.png) | ![Floors, dark](docs/screenshots/water-floors-dark.png) | ![One flat, dark](docs/screenshots/water-flat-dark.png) |

![Water ledger hero with the odometer](docs/screenshots/water-hero.png)

## What is in it

| Page | What it does | Public? |
| --- | --- | --- |
| **Home** | A "Today" slip worked out in India time (which waste is collected today, whether it is Silent Hours, the latest event), a tile directory, national emergency numbers, photos, the children's library | Yes |
| **Events** | A timeline of festivals and get-togethers. The date sorts upcoming events first. Group photos are residents-only | Yes, group photos locked |
| **Contacts** | The maintenance manager, plumber and electrician, the 24/7 security desk | Manager yes, the rest locked |
| **Committee** | Office bearers and department owners, each with a primary and a secondary | Locked |
| **Water ledger** | Every flat's monthly use, rank against the building, a household estimator, a bill explainer, tanks and pipes charts | Locked |
| **Byelaws** | About 130 rules in plain words, searchable, each citing the page of the registered byelaws or the Rule Book heading it comes from. Conflicts between documents are shown, and the byelaws prevail | Rules yes, scan locked |
| **Privacy, Terms, Legal notice** | Plain-language pages. No warranty and zero liability | Yes |

Small things that took care: flat search accepts `P-15`, `P15`, `P 15`, `p:15` and `P_15` as the same flat; the dashboard sort is By flat, Highest or Lowest; everything works at 375 px wide; keyboard focus is visible; nothing loads from third parties except self-hosted fonts.

## How the locking works

There is no user database. Residents type one shared code once per device.

- The code lives in the `MJ_ACCESS_CODE` environment variable. `MJ_SESSION_SECRET` signs a cookie (HMAC) that lasts about 400 days and is renewed on each visit. Changing the code signs everyone out. With either variable missing the site **fails closed**.
- Locked content is rendered on the server only for a valid cookie. The committee and services data live in `lib/association.ts`, which imports `server-only`, so it can never be bundled into a browser script. Pages read the cookie on the server and render the names and numbers only for a valid one; visitors get a short note and the unlock form.
- Gated files (the byelaws PDF, the Rule Book screenshot, group photos) are in `private/`, **not** `public/`, and are served by route handlers that check the cookie first. Tests check that the byelaws routes and the event-photo route verify the cookie and that gated files are not under `public/`.
- Occupancy notes in the source spreadsheet ("empty", "long absence", "vacated") are deliberately never exported, because they say which flats are empty. A test enforces it.
- The whole water ledger sits behind the same code, so the flat-by-flat table is never public.

This is a neighbourhood convenience, not bank-grade security: anyone with the code can see what residents see. It is meant to keep strangers out and to stop a search engine or a casual visitor from reading a flat-by-flat table.

## Run it

You need Node 20 or newer.

```bash
npm ci
cp .env.example .env.local   # then set MJ_ACCESS_CODE and a random MJ_SESSION_SECRET (32+ characters)
npm run dev                  # http://localhost:3920
npm test
```

Open `/water`, type the code you set, and you are in. The sample data has 140 flats across five floors (G, F, S, T, P).

## Make it yours

1. **People and numbers:** `lib/association.ts` (committee, tradespeople, security desk) and `components/SiteFooter.tsx` (the maintenance contact). All sample values.
2. **Your community:** `lib/community.ts` (address, photos, helplines, library), `lib/events.ts` (add the newest event at the top), `lib/byelaws.ts` (the rules, each with its source), `app/layout.tsx` (names and description). The photos in `public/photos` are grey placeholders with the same sizes as the real ones.
3. **Gated files:** replace the placeholders in `private/` with your own, and set the page count in `lib/byelaws.ts` to match your PDF. The Vercel build copies `private/` into the serverless bundle through `outputFileTracingIncludes` in `next.config.ts`. Keep the byelaws PDF under 4 MB, which is Vercel's non-streamed response limit.
4. **Water data:** put each month's meter reading in a spreadsheet, then run `npm run data -- "<your.xlsx>"`. It uses only the Python standard library, finds the months from the column headings, converts old litre meters to kilolitres and writes `lib/water.json`. A month that straddles a meter replacement is stored as no reading rather than a wrong one. The sample file was made with a seeded random generator, so it is safe to publish.
5. **Costs:** `scripts/set_costs.py` fills `lib/costs.json` (tankers, borewell power, sewage-plant vendor and consumables) so the bill explainer can share the real bill by use.
6. **Deploy:** it is a standard Next.js 16 app. On Vercel, set the two environment variables and deploy.

## Built with

Next.js 16 (App Router, server components, route handlers), React 19, TypeScript, plain CSS with design tokens, and Vitest. No analytics, one cookie (the residents' sign-in) and a light/dark choice kept in the browser's local storage, no advertising of any kind. Fonts are Young Serif, Figtree and IBM Plex Mono, self-hosted through Fontsource.

## Licence and notice

The code is released under the [MIT Licence](LICENSE).

The name "Mana Jardin", its flower logo and the text of its byelaws and Rule Book belong to the Mana Jardin community. They are here so the portal builds as it runs, not as a licence to reuse them. If you adapt this for your own apartment, replace them with yours.

This project is provided without warranties of any kind, and its author accepts zero liability for its use.

Made by [MSRX](https://www.msrx.co.in) (Mrinal Singh Raja), a resident of Mana Jardin.
