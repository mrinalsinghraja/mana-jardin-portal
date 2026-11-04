"use client";

import { flatBill, monthRates, rupees, STP_SHARE, TANKER_RATE_PER_KL, type Costs } from "@/lib/costs";
import { fmt, mean, type Flat, type WaterData } from "@/lib/stats";

export function Impact({ data, costs, flat }: { data: WaterData; costs: Costs; flat?: Flat }) {
  const li = data.months.length - 1;
  const month = data.months[li];
  const used = data.flats.map((f) => f.use[li]).filter((x): x is number => x !== null);
  const totalKl = used.reduce((a, b) => a + b, 0);
  const avg = mean(used);
  const rates = monthRates(costs[month.key], totalKl);

  if (!flat) {
    return (
      <section className="card">
        <p className="eyebrow">Your impact</p>
        <h2>See your share of the bill</h2>
        <p className="compare">Choose your flat at the top to see how your use affects the water bill and the STP charge.</p>
      </section>
    );
  }

  const kl = flat.use[li];
  if (kl === null) {
    return (
      <section className="card">
        <p className="eyebrow">Your impact</p>
        <h2>No reading this month</h2>
        <p className="compare">There is no usable reading for flat {flat.id} in {month.label}, so there is nothing to compare yet.</p>
      </section>
    );
  }

  const diff = kl - avg;
  const pct = avg > 0 ? Math.round((Math.abs(diff) / avg) * 100) : 0;
  const stpKl = kl * STP_SHARE;
  const perKl = rates ? rates.waterRate + rates.stpRate : null;
  const cut10 = kl * 0.1;
  const bill = rates ? flatBill(rates, kl, used.length) : null;
  const tone = diff <= -0.1 * avg ? "good" : diff < 0.1 * avg ? "ok" : "warn";

  return (
    <section className="card">
      <p className="eyebrow">Your impact · {month.label}</p>
      <h2>Where your {fmt(kl)} kL goes</h2>
      <p className="muted small">What your water means for the bill and for the STP.</p>

      <div className={`verdict verdict-${tone}`}>
        <strong>
          {tone === "ok"
            ? `Right around the average flat (${fmt(avg)} kL)`
            : `${fmt(Math.abs(diff))} kL ${diff < 0 ? "less" : "more"} than the average flat (${pct}% ${diff < 0 ? "below" : "above"})`}
        </strong>
        <p>
          {tone === "good" &&
            "Thank you. You are not only saving money, you are helping the planet. Every litre you save is a litre the STP does not have to clean. Keep going green!"}
          {tone === "ok" &&
            "A few small habits, like shorter showers, full washing-machine loads and fixing a dripping tap, can take you below average and save money twice over."}
          {tone === "warn" &&
            "Every extra litre is charged twice: once as water and once as STP charge. Checking for leaks and a few small habits can bring it down, and you save money doing it."}
        </p>
      </div>

      <h3 className="sub">The domino effect</h3>
      <ol className="domino">
        <li>You used <strong>{fmt(kl)} kL</strong> of fresh water.</li>
        <li>About <strong>{Math.round(STP_SHARE * 100)}%</strong> of it, around <strong>{fmt(stpKl)} kL</strong>, ends up in the apartment’s STP to be cleaned.</li>
        <li>Cleaning it costs electricity, consumables and the vendor’s time, and that cost is shared <strong>in proportion to water used</strong>, not equally.</li>
        <li>So 1 kL saved reduces both your water bill and your STP charge.</li>
      </ol>

      {rates && bill ? (
        <>
          <h3 className="sub">Your bill for {month.label}</h3>
          <table className="bill">
            <tbody>
              <tr><td>Water ({fmt(kl)} kL × {rupees(rates.waterRate)}/kL)</td><td>{rupees(bill.water)}</td></tr>
              <tr><td>STP charge ({fmt(kl)} kL × {rupees(rates.stpRate)}/kL)</td><td>{rupees(bill.stp)}</td></tr>
              <tr className="total"><td>Total</td><td>{rupees(bill.total)}</td></tr>
            </tbody>
          </table>
          <p className="compare">
            If the STP charge were split equally, every flat would pay {rupees(bill.stpIfEqual)}. By usage you pay {rupees(bill.stp)},{" "}
            {bill.stpSaved >= 0
              ? `so you pay ${rupees(bill.stpSaved)} less because you use less water.`
              : `${rupees(-bill.stpSaved)} more, because you use more water than most.`}
          </p>
          <p className="compare">
            Every 1 kL you use costs about <strong>{rupees(perKl ?? 0)}</strong> (water plus STP). Cutting just 10% ({fmt(cut10)} kL) would save about{" "}
            <strong>{rupees(cut10 * (perKl ?? 0))}</strong> a month, around <strong>{rupees(cut10 * (perKl ?? 0) * 12)}</strong> a year.
          </p>
        </>
      ) : (
        <>
          <h3 className="sub">What it costs</h3>
          <p className="compare">
            The exact water and STP rates for {month.label} are not published yet. For a rough idea: water brought by tanker costs about{" "}
            <strong>{rupees(TANKER_RATE_PER_KL)} per kL</strong>, so {fmt(kl)} kL would be about <strong>{rupees(kl * TANKER_RATE_PER_KL)}</strong> if it all came
            by tanker. Borewell water costs less per kL. The real bill is each flat’s kL times the month’s rates, once the bills are in.
          </p>
        </>
      )}
    </section>
  );
}
