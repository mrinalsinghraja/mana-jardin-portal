import { STP_SHARE, TANKER_KL, TANKER_RATE, TANKER_RATE_PER_KL, rupees } from "@/lib/costs";

const EXAMPLE = [
  { flat: "A", units: 1 },
  { flat: "B", units: 2 },
  { flat: "C", units: 5 },
  { flat: "D", units: 2 },
];
const STP_TOTAL = 4;

export function BillExplainer() {
  const total = EXAMPLE.reduce((a, e) => a + e.units, 0);
  return (
    <section className="card">
      <p className="eyebrow">The bill</p>
      <h2>How the water bill and STP charge work</h2>
      <p className="muted small">Everything is shared by how much water each flat actually uses, so it is fair and transparent.</p>

      <h3 className="sub">Where the water comes from</h3>
      <ul className="plain">
        <li><strong>Tankers:</strong> one tanker brings about {TANKER_KL.toLocaleString("en-IN")} kL ({(TANKER_KL * 1000).toLocaleString("en-IN")} litres) and costs {rupees(TANKER_RATE)}, about {rupees(TANKER_RATE_PER_KL)} per kL.</li>
        <li><strong>Borewells:</strong> two working borewells pump our own water. They have their own electricity meter, so the power bill is the cost of that water.</li>
        <li><strong>A mix:</strong> in a month with both, we add up the tanker bills and the borewell electricity bill, then divide by the total kL used by all flats to get one rate per kL.</li>
      </ul>

      <h3 className="sub">The STP charge follows your water</h3>
      <p>
        About {Math.round(STP_SHARE * 100)}% of the water that comes into a home goes down the drain to the STP, which cleans it so it can be reused for gardening and flush tanks.
        Running the STP costs money (the vendor, electricity and consumables), and that cost is also shared by <strong>water used</strong>.
        So if you use more water, your water bill <em>and</em> your STP charge both go up. If you save water, you save on both.
      </p>

      <h3 className="sub">A quick example</h3>
      <p className="muted small">Four flats, STP cost {rupees(STP_TOTAL)} in total, {total} units of water used.</p>
      <table className="bill ex">
        <thead>
          <tr><th>Flat</th><th>Water</th><th>Equal split</th><th>By usage</th></tr>
        </thead>
        <tbody>
          {EXAMPLE.map((e) => (
            <tr key={e.flat}>
              <td>{e.flat}</td>
              <td>{e.units}</td>
              <td>₹{(STP_TOTAL / EXAMPLE.length).toFixed(2)}</td>
              <td><strong>₹{((STP_TOTAL * e.units) / total).toFixed(2)}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Flat A uses little water and pays only ₹0.40 instead of ₹1. Flat C uses a lot and pays ₹2.00, which is a nudge to look for leaks and cut waste.
        Good habits are rewarded, and everyone can see how it is worked out.
      </p>
    </section>
  );
}
