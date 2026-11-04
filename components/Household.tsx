"use client";

import { useEffect, useMemo, useState } from "react";
import { Bars } from "./Bars";
import { BENCHMARK_LPCD, DISHWASHER_SAVING_LPD, EMPTY_HOUSEHOLD, FLUSH_LPCD, HELP_LPD, LPCD, PET_LPD, estimate, verdict, type Household as H } from "@/lib/household";
import { flatAverage, fmt, type Flat, type WaterData } from "@/lib/stats";

const KEY = "mj_household";

function range(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function Pick({
  id,
  label,
  hint,
  value,
  options,
  onChange,
  suffix = "",
  show,
}: {
  id: string;
  label: string;
  hint?: string;
  value: number;
  options: number[];
  onChange: (v: number) => void;
  suffix?: string;
  show?: (v: number) => string;
}) {
  return (
    <div>
      <label htmlFor={id}>
        {label}
        {hint && <span className="muted small"> {hint}</span>}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((o) => (
          <option key={o} value={o}>{show ? show(o) : `${o}${suffix}`}</option>
        ))}
      </select>
    </div>
  );
}

const visits = (v: number) => ["None", "Some days", "Every day"][v] ?? String(v);

function load(): H {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return Object.fromEntries(
        Object.keys(EMPTY_HOUSEHOLD).map((k) => [k, Number.isFinite(p?.[k]) ? p[k] : (EMPTY_HOUSEHOLD as Record<string, number>)[k]]),
      ) as H;
    }
  } catch {}
  return EMPTY_HOUSEHOLD;
}

export function Household({ data, flat }: { data: WaterData; flat?: Flat }) {
  const [h, setH] = useState<H>(EMPTY_HOUSEHOLD);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setH(load());
    setReady(true);
  }, []);

  function set<K extends keyof H>(k: K, v: number) {
    setH((prev) => {
      const next = { ...prev, [k]: v };
      // keep paired fields sensible: no visits without people, no stay without days
      if (k === "lunchGuests" && v === 0) next.lunchTimes = 0;
      if (k === "lunchGuests" && v > 0 && !next.lunchTimes) next.lunchTimes = 1;
      if (k === "dinnerGuests" && v === 0) next.dinnerTimes = 0;
      if (k === "dinnerGuests" && v > 0 && !next.dinnerTimes) next.dinnerTimes = 1;
      if (k === "stayGuests" && v === 0) next.stayDays = 0;
      if (k === "stayGuests" && v > 0 && !next.stayDays) next.stayDays = 2;
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  const est = useMemo(() => estimate(h), [h]);
  const li = data.months.length - 1;
  const latest = flat ? flat.use[li] : null;
  const avg = flat ? flatAverage(flat) : null;
  const compare = latest !== null && latest !== undefined ? latest : avg;
  const v = compare !== null && est.totalKl > 0 ? verdict(compare, est.totalKl) : null;
  const usedLabel = latest !== null && latest !== undefined ? data.months[li].label : "average";

  return (
    <section className="card">
      <p className="eyebrow">Your household</p>
      <h2>How much should your family use?</h2>
      <p className="muted small">
        Tell us who lives in your flat and we will estimate a sensible monthly use. Everything is optional.
      </p>

      <h3 className="sub">Who lives in your flat</h3>
      <div className="pickgrid two">
        <Pick id="adults" label="Adults" hint="(18+)" value={h.adults} options={range(0, 8)} onChange={(x) => set("adults", x)} />
        <Pick id="children" label="Children" hint="(5–17 years)" value={h.children} options={range(0, 6)} onChange={(x) => set("children", x)} />
        <Pick id="toddlers" label="Toddlers" hint="(1–4 years)" value={h.toddlers} options={range(0, 4)} onChange={(x) => set("toddlers", x)} />
        <Pick id="babies" label="Babies" hint="(under 1 year)" value={h.babies} options={range(0, 3)} onChange={(x) => set("babies", x)} />
      </div>

      <details className="guests">
        <summary>Guests (optional)</summary>
        <p className="muted small">Think of a usual month.</p>
        <h3 className="sub">Lunch guests</h3>
        <div className="pickgrid two">
          <Pick id="lg" label="How many people" value={h.lunchGuests} options={range(0, 12)} onChange={(x) => set("lunchGuests", x)} />
          {h.lunchGuests > 0 && (
            <Pick id="lt" label="How many times a month" value={h.lunchTimes} options={range(1, 20)} onChange={(x) => set("lunchTimes", x)} />
          )}
        </div>
        <h3 className="sub">Dinner guests</h3>
        <div className="pickgrid two">
          <Pick id="dg" label="How many people" value={h.dinnerGuests} options={range(0, 12)} onChange={(x) => set("dinnerGuests", x)} />
          {h.dinnerGuests > 0 && (
            <Pick id="dt" label="How many times a month" value={h.dinnerTimes} options={range(1, 20)} onChange={(x) => set("dinnerTimes", x)} />
          )}
        </div>
        <h3 className="sub">Guests staying over</h3>
        <div className="pickgrid two">
          <Pick id="sg" label="How many guests" value={h.stayGuests} options={range(0, 8)} onChange={(x) => set("stayGuests", x)} />
          {h.stayGuests > 0 && (
            <Pick id="sd" label="Days each stays" value={h.stayDays} options={range(1, 30)} onChange={(x) => set("stayDays", x)} suffix={h.stayDays === 1 ? " day" : " days"} />
          )}
        </div>
      </details>

      <details className="guests">
        <summary>Pets (optional)</summary>
        <p className="muted small">Pets use water for drinking, baths, bowls, tanks and cleaning up.</p>
        <div className="pickgrid two">
          <Pick id="dogS" label="Dogs" hint="(small or medium)" value={h.dogsSmall} options={range(0, 4)} onChange={(x) => set("dogsSmall", x)} />
          <Pick id="dogL" label="Dogs" hint="(large)" value={h.dogsLarge} options={range(0, 3)} onChange={(x) => set("dogsLarge", x)} />
          <Pick id="cats" label="Cats" value={h.cats} options={range(0, 5)} onChange={(x) => set("cats", x)} />
          <Pick id="birds" label="Birds" value={h.birds} options={range(0, 6)} onChange={(x) => set("birds", x)} />
          <Pick id="turtles" label="Turtles / tortoises" value={h.turtles} options={range(0, 3)} onChange={(x) => set("turtles", x)} />
          <Pick id="tankS" label="Aquariums" hint="(small, up to 100 L)" value={h.tanksSmall} options={range(0, 3)} onChange={(x) => set("tanksSmall", x)} />
          <Pick id="tankL" label="Aquariums" hint="(large, 100–300 L)" value={h.tanksLarge} options={range(0, 2)} onChange={(x) => set("tanksLarge", x)} />
        </div>
      </details>

      <details className="guests">
        <summary>Help at home and dishwasher (optional)</summary>
        <p className="muted small">Helpers often leave taps running longer than the family would. A dishwasher uses less than washing by hand.</p>
        <div className="pickgrid two">
          <Pick id="maid" label="Cleaning help" hint="(maid)" value={h.cleaningHelp} options={[0, 1, 2]} onChange={(x) => set("cleaningHelp", x)} show={visits} />
          <Pick id="cook" label="Cook" value={h.cook} options={[0, 1, 2]} onChange={(x) => set("cook", x)} show={visits} />
          <Pick id="dw" label="Dishwasher" value={h.dishwasher} options={[0, 1]} onChange={(x) => set("dishwasher", x)} show={(v) => (v ? "Yes" : "No")} />
        </div>
        <p className="muted small">A live-in helper who eats and bathes here counts as an adult above.</p>
      </details>

      <div className="result" aria-live="polite">
        <div className="muted small">Recommended for your household</div>
        <div className="huge">{fmt(est.totalKl)} <span className="unit">kL / month</span></div>
        {est.residents > 0 && (
          <p className="muted small">
            Family {fmt(est.residentsKl)} kL
            {est.petsKl > 0 && <> + pets {fmt(est.petsKl)} kL</>}
            {est.helpKl > 0 && <> + help {fmt(est.helpKl)} kL</>}
            {est.guestsKl > 0 && <> + guests {fmt(est.guestsKl)} kL</>}
            {est.perPersonLitresPerDay !== null && <> · about {Math.round(est.perPersonLitresPerDay)} litres per person per day</>}
          </p>
        )}
      </div>

      {ready && flat && v && compare !== null && (
        <div className={`verdict verdict-${v.tone}`}>
          <strong>Flat {flat.id}: {fmt(compare)} kL ({usedLabel}) · {v.headline}</strong>
          <p>{v.detail}</p>
        </div>
      )}
      {ready && !flat && <p className="compare">Choose your flat at the top to compare your actual use with this guide.</p>}

      {flat && est.totalKl > 0 && (
        <>
          <Bars values={flat.use} labels={data.months.map((m) => m.label)} line={flat.use.map(() => est.totalKl)} lineLabel="recommended" unit=" kL" decimals={1} />
          <p className="legend"><span className="sw sw-bar" /> your actual use <span className="sw sw-line" /> recommended</p>
        </>
      )}

      <details className="how">
        <summary>How this is worked out</summary>
        <ul>
          <li>The Government of India benchmark for cities is {BENCHMARK_LPCD} litres per person per day (IS:1172): bathing, flushing, washing clothes, cleaning utensils, cooking and drinking.</li>
          <li>At Mana Jardin toilet flushing comes from a separate supply and is not on your flat meter. So we take off about {FLUSH_LPCD} litres for flushing and use {LPCD.adult} litres for an adult.</li>
          <li>Per person per day we use: adult {LPCD.adult} L, child (5–17) {LPCD.child} L, toddler (1–4) {LPCD.toddler} L, baby {LPCD.baby} L. A baby drinks very little but adds nappy, bottle and clothes washing, so a baby counts for more than their size suggests.</li>
          <li>Pets per day: small or medium dog {PET_LPD.dogSmall} L, large dog {PET_LPD.dogLarge} L, cat {PET_LPD.cat} L, bird {PET_LPD.bird} L, turtle {PET_LPD.turtle} L, small aquarium {PET_LPD.tankSmall} L, large aquarium {PET_LPD.tankLarge} L.</li>
          <li>Help at home: a cleaning maid adds {HELP_LPD.cleaning} L and a cook {HELP_LPD.cook} L on the days they come (“some days”, about 3 a week, counts as 40% of that). A dishwasher takes {DISHWASHER_SAVING_LPD} L per person per day off.</li>
          <li>Each person at a lunch or dinner counts {LPCD.mealGuest} L (cooking, utensils, drinking, toilet). A guest who stays over counts like an adult, {LPCD.stayGuest} L a day.</li>
          <li>Months are counted as 30 days. Hot weather, a work-from-home family or a maid’s use can reasonably push the figure up.</li>
          <li>This is a planning guide, not a rule or a limit.</li>
        </ul>
      </details>
    </section>
  );
}
