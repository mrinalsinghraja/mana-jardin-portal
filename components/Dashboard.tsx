"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bars } from "./Bars";
import { FloorPipes } from "./FloorPipes";
import { BillExplainer } from "./BillExplainer";
import { Household } from "./Household";
import { Impact } from "./Impact";
import { Odometer } from "./Odometer";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import type { Costs } from "@/lib/costs";
import {
  FLOORS,
  flatAverage,
  floorName,
  flatKey,
  fmt,
  groupAverages,
  unitOf,
  monthTotals,
  naturalFlatSort,
  rankIn,
  type Flat,
  type WaterData,
} from "@/lib/stats";

const MY_FLAT_KEY = "mj_my_flat";
const MONTH_NAMES: Record<string, string> = {
  Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June",
  Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December",
};
const FLOOR_SHORT: Record<string, string> = { G: "Ground", F: "1st", S: "2nd", T: "3rd", P: "4th" };

function FlatCard({ data, flat }: { data: WaterData; flat: Flat }) {
  const li = data.months.length - 1;
  const medians = useMemo(() => monthTotals(data).map((t) => t.median), [data]);
  const latest = flat.use[li];
  const avg = flatAverage(flat);
  const rank = rankIn(data, flat, li);
  const med = medians[li];
  const diff = latest !== null && med > 0 ? Math.round(((latest - med) / med) * 100) : null;
  const labels = data.months.map((m) => m.label);

  return (
    <section className="card flatcard" aria-live="polite">
      <p className="eyebrow">Your flat · {floorName(flat.group)}</p>
      <h2 className="flat-id">{flat.id}</h2>
      {latest !== null && (
        <Odometer value={latest} minDigits={3} size="md" label={`${fmt(latest)} kilolitres in ${MONTH_NAMES[data.months[li].label]}`} />
      )}
      <dl className="facts">
        <div>
          <dt>{data.months[li].label}</dt>
          <dd>{fmt(latest)} <small>kL</small></dd>
        </div>
        <div>
          <dt>Monthly average</dt>
          <dd>{fmt(avg)} <small>kL</small></dd>
        </div>
        <div>
          <dt>Rank, most first</dt>
          <dd>{rank ? <>{rank.rank}<small> of {rank.of}</small></> : "–"}</dd>
        </div>
      </dl>
      {diff !== null && (
        <p className="compare">
          {diff === 0
            ? "Exactly the building median this month."
            : `${Math.abs(diff)}% ${diff > 0 ? "above" : "below"} the building median of ${fmt(med)} kL this month.`}
        </p>
      )}
      <Bars values={flat.use} labels={labels} line={medians} lineLabel="building median" unit=" kL" decimals={1} />
      <p className="legend"><span className="sw sw-bar" /> this flat <span className="sw sw-line" /> building median</p>
      {flat.use.some((u) => u === null) && (
        <p className="muted small">“–” means no usable reading that month, for example when the meter was replaced.</p>
      )}
    </section>
  );
}

export function Dashboard({ data, costs }: { data: WaterData; costs: Costs }) {
  const li = data.months.length - 1;
  const totals = useMemo(() => monthTotals(data), [data]);
  const groups = useMemo(() => groupAverages(data), [data]);
  const sorted = useMemo(() => [...data.flats].sort((a, b) => naturalFlatSort(a.id, b.id)), [data]);
  const labels = data.months.map((m) => m.label);

  const [mine, setMine] = useState("");
  const [floor, setFloor] = useState("");
  const [q, setQ] = useState("");
  const [order, setOrder] = useState<"flat" | "high" | "low">("flat");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(MY_FLAT_KEY);
      if (saved && data.flats.some((f) => f.id === saved)) {
        setMine(saved);
        setFloor(saved.split("-")[0]);
      }
    } catch {}
  }, [data]);

  function chooseFloor(code: string) {
    setFloor(code);
    if (mine && mine.split("-")[0] !== code) choose("");
  }

  function choose(id: string, scroll = false) {
    setMine(id);
    if (id) setFloor(id.split("-")[0]);
    try {
      if (id) localStorage.setItem(MY_FLAT_KEY, id);
      else localStorage.removeItem(MY_FLAT_KEY);
    } catch {}
    if (scroll) cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const month = data.months[li];
  const cur = totals[li];
  const prev = totals[li - 1];
  const change = prev && prev.total > 0 ? ((cur.total - prev.total) / prev.total) * 100 : null;
  const first = totals[0];
  const sinceFirst = first && first.total > 0 ? ((cur.total - first.total) / first.total) * 100 : null;
  const grandTotal = totals.reduce((a, t) => a + t.total, 0);
  const flat = data.flats.find((f) => f.id === mine);
  const unitsOnFloor = useMemo(() => sorted.filter((f) => f.group === floor), [sorted, floor]);
  
  const list = useMemo(() => {
    const needle = flatKey(q);
    const rows = sorted.filter((f) => !needle || flatKey(f.id).includes(needle));
    // Flats with no reading this month go to the end either way.
    if (order === "high") return [...rows].sort((a, b) => (b.use[li] ?? -1) - (a.use[li] ?? -1));
    if (order === "low") return [...rows].sort((a, b) => (a.use[li] ?? Infinity) - (b.use[li] ?? Infinity));
    return rows;
  }, [sorted, q, order, li]);
  const maxLatest = Math.max(1, ...data.flats.map((f) => f.use[li] ?? 0));

  return (
    <div className="page">
      <SiteHeader subtitle="Water ledger" current="water" />

      <section className="hero" aria-labelledby="hero-title">
        <p className="hero-kicker">{MONTH_NAMES[month.label]} {month.year} · whole building</p>
        <h1 id="hero-title" className="hero-title">This month Mana Jardin drew</h1>
        <Odometer value={cur.total} label={`${Math.round(cur.total).toLocaleString("en-IN")} kilolitres`} />
        <p className="hero-caption">
          kilolitres of fresh water across {cur.n} flats. One kilolitre is 1,000 litres.
        </p>
        <ul className="chips">
          {change !== null && (
            <li className={change > 0 ? "chip chip-up" : "chip chip-down"}>
              {change > 0 ? "▲" : "▼"} {Math.abs(change).toFixed(0)}% on {MONTH_NAMES[data.months[li - 1].label]}
            </li>
          )}
          <li className="chip">{fmt(cur.avg)} kL per flat</li>
          {sinceFirst !== null && <li className="chip">{Math.round(grandTotal).toLocaleString("en-IN")} kL since {data.months[0].label}</li>}
        </ul>
      </section>

      <section className="card pick">
        <p className="eyebrow">Find your flat</p>
        <h2>Which floor do you live on?</h2>
        <div className="floors" role="group" aria-label="Floor">
          {FLOORS.map((f) => (
            <button
              key={f.code}
              type="button"
              className="floor"
              aria-pressed={floor === f.code}
              aria-label={f.name}
              onClick={() => chooseFloor(f.code)}
            >
              <span className="floor-code">{f.code}</span>
              <span className="floor-name">{FLOOR_SHORT[f.code]}</span>
            </button>
          ))}
        </div>
        <label htmlFor="unit" className="unit-label">Flat number</label>
        <select id="unit" value={mine} disabled={!floor} onChange={(e) => choose(e.target.value)}>
          <option value="">{floor ? `Choose your ${floorName(floor).toLowerCase()} flat…` : "Pick a floor first"}</option>
          {unitsOnFloor.map((f) => (
            <option key={f.id} value={f.id}>{unitOf(f.id)}</option>
          ))}
        </select>
        <p className="muted small">Remembered on this phone, so next time it opens on your flat.</p>
      </section>

      <div ref={cardRef} className="anchor">{flat && <FlatCard data={data} flat={flat} />}</div>

      <Impact data={data} costs={costs} flat={flat} />

      <Household data={data} flat={flat} />

      <section className="card">
        <p className="eyebrow">The building</p>
        <h2>Total use each month</h2>
        <p className="muted small">All flats together, in kL. Tap a tank for its figure.{sinceFirst !== null && ` ${month.label} was ${Math.abs(sinceFirst).toFixed(0)}% ${sinceFirst >= 0 ? "higher" : "lower"} than ${data.months[0].label}.`}</p>
        <Bars values={totals.map((t) => t.total)} labels={labels} unit=" kL" />
      </section>

      <section className="card">
        <p className="eyebrow">The building</p>
        <h2>The typical flat</h2>
        <p className="muted small">Average kL per flat each month; the dashed level is the median flat. Tap a tank for its figure.</p>
        <Bars values={totals.map((t) => t.avg)} labels={labels} line={totals.map((t) => t.median)} unit=" kL" decimals={1} />
        <p className="legend"><span className="sw sw-bar" /> average <span className="sw sw-line" /> median</p>
      </section>

      <section className="card">
        <p className="eyebrow">The building</p>
        <h2>Floor by floor</h2>
        <p className="muted small">Average kL per flat per month, top floor at the top like the building.</p>
        <FloorPipes groups={groups} />
      </section>

      <section className="card">
        <p className="eyebrow">Every flat · {MONTH_NAMES[month.label]}</p>
        <h2>All {data.flats.length} flats</h2>
        <div className="tools">
          <input
            type="search"
            inputMode="search"
            placeholder="Search a flat, e.g. S-12"
            aria-label="Search flats"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="seg" role="group" aria-label="Sort">
            <button type="button" aria-pressed={order === "flat"} onClick={() => setOrder("flat")}>By flat</button>
            <button type="button" aria-pressed={order === "high"} onClick={() => setOrder("high")}>Highest</button>
            <button type="button" aria-pressed={order === "low"} onClick={() => setOrder("low")}>Lowest</button>
          </div>
        </div>
        <ul className="rows">
          {list.map((f) => {
            const v = f.use[li];
            return (
              <li key={f.id}>
                <button type="button" onClick={() => choose(f.id, true)} aria-label={`Flat ${f.id}, ${v === null ? "no reading" : fmt(v) + " kL"}. Show details`}>
                  <span className="rid">{f.id}</span>
                  <span className="rbar"><span className={((v ?? 0) / maxLatest) < 0.05 ? "tiny" : undefined} style={{ width: `${((v ?? 0) / maxLatest) * 100}%` }} /></span>
                  <span className="rval">{fmt(v)}</span>
                </button>
              </li>
            );
          })}
          {list.length === 0 && <li className="muted small empty">No flat matches “{q}”. Try a floor letter and number, like T-15.</li>}
        </ul>
      </section>

      <BillExplainer />

      <section className="card notes">
        <p className="eyebrow">Fine print</p>
        <h2>How to read this</h2>
        <ul>
          <li>Use is the difference between two month-end meter readings, from the association’s monthly reading sheet (first reading {data.firstReading}).</li>
          <li>All used water in Mana Jardin (kitchen, bathrooms, basins and flushing) goes to the apartment’s sewage treatment plant (STP). The treated water is reused for gardening and for flush tanks.</li>
          <li>Flat meters count only the fresh water coming into your flat, not the treated flush water.</li>
          <li>Old-style meters count in litres. They are converted to kL here so every flat is comparable.</li>
          <li>A month is left blank (“–”) when a meter was replaced or the reading could not be used.</li>
          <li>Readings are taken by hand and may contain mistakes. If your figure looks wrong, contact the maintenance office below.</li>
          <li>A big jump can be a leak or a running tap or tank. Worth checking your taps, flush tanks and overhead tank float.</li>
        </ul>
      </section>

      <SiteFooter updated={data.generated} />
    </div>
  );
}
