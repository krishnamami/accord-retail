import { useState } from "react";
import { IMPACT } from "./impact-data.js";

// "Estimate for your chain": applies a rate measured in the preview run to one number the retailer knows.
// Only for use cases whose result comes from real demand (not from problems we planted). Rates: impact-data.js.
const money = (x) => x >= 1e6 ? "$" + (x / 1e6).toFixed(x >= 1e7 ? 0 : 1) + "M" : x >= 1e3 ? "$" + Math.round(x / 1e3) + "k" : "$" + Math.round(x);
const pct = (x, d = 1) => (100 * x).toFixed(d) + "%";

const SETUP = {
  forecast: {
    input: "Annual sales of fresh products delivered daily from your DC",
    unit: "$M a year", start: 100,
    rate: IMPACT.forecast.rate,
    result: "in sales a year that re-splits released overnight would recover",
    formula: (r) => `your sales × ${pct(r.central, 2)} of demand recovered by released re-splits (measured over ${r.nights} nights; individual nights ranged ${pct(r.low)}–${pct(r.high)})`,
    caveat: (r) => `Measured against store splits fixed two to four days ahead, which lost ${pct(r.baseline_lost_share)} of demand in this test. If your splits are already closer to tomorrow’s demand, expect less. Excludes the partial re-splits Accord only suggests.`,
  },
  markdown: {
    input: "Annual fresh write-offs, at cost",
    unit: "$M a year", start: 5,
    rate: IMPACT.markdown.rate,
    result: "less written off a year, at cost",
    formula: (r) => `your write-offs × ${pct(r.central)} fewer (each batch counted once; measured over ${r.nights} nights; individual nights ranged ${pct(r.low)}–${pct(r.high)})`,
    caveat: (r) => `Measured against keeping the full price. A fixed habit rule (30% off with 2 days left) cut write-offs too but lost margin overall, so if you already mark down by habit, the gain shows up as margin more than as write-off. Write-offs ran at ${pct(r.writeoff_share_of_sales)} of sales in this test.`,
  },
};

export default function ImpactEstimator({ id }) {
  const s = SETUP[id];
  const [m, setM] = useState(s ? s.start : 0);
  if (!s) return null;
  const r = s.rate;
  const base = (Number(m) || 0) * 1e6;
  return (
    <div className="ar-estimate">
      <div className="ar-estimate-head">
        <p className="ar-estimate-title">Estimate for your chain</p>
        <span className="ar-impact-chip is-est">Estimate · your number × our measured rate</span>
      </div>
      <div className="ar-estimate-body">
        <label className="ar-estimate-input">
          <span>{s.input}</span>
          <span className="ar-estimate-field">$<input type="number" min="0" step="1" inputMode="decimal" value={m} onChange={(e) => setM(e.target.value)} aria-label={s.input + " in millions of dollars"} />M a year</span>
        </label>
        <div className="ar-estimate-out" aria-live="polite">
          <p className="ar-estimate-value">{money(base * r.central)}</p>
          <p className="ar-estimate-label">{s.result}</p>
          <p className="ar-estimate-range">Range from the slowest to the best night: {money(base * r.low)} – {money(base * r.high)}</p>
        </div>
      </div>
      <p className="ar-estimate-note"><strong>How:</strong> {s.formula(r)}. {s.caveat(r)} A pilot measures the rate on your own data.</p>
    </div>
  );
}
