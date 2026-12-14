// Every headline number on the use-case pages, with what it rests on. ProofBar and the "How we test" docs article both
// read from here, so a number and its source label can't drift apart. Figures are copied from each page's verified run
// (Stock & Replenishment, PO & Shipment Exceptions, Markdown) or read from the generated WB05 and WB06 data
// (Forecast Change, Assortment Exit Review).
import { FC } from "./use-case-forecast-data.js";
import { AE } from "./use-case-assortment-data.js";
import { IMPACT } from "./impact-data.js";

export const DATASET = {
  name: "FreshRetailNet-50K",
  by: "Dingdong",
  url: "https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K",
  paper: "https://arxiv.org/abs/2505.16319",
  license: "CC BY 4.0",
  scale: "898 stores, 863 products, hourly sales with hourly in-stock status",
  used: "10 stores and 40 fresh products from it (Assortment Exit Review: every product those stores carry, 306)",
};

export const BASIS = {
  real: { label: "Real data", style: "background: #d4eedc; color: #0c3f2a",
          desc: "Computed only from the public sales dataset. Anyone can download it and check." },
  mixed: { label: "Real sales + simulated records", style: "background: #fbe6bd; color: #5c3a00",
           desc: "Real store sales drive demand; orders, stock positions, prices or supplier messages are simulated." },
  sim: { label: "Simulated test", style: "background: #e3e9ef; color: #23394a",
         desc: "Problems we planted in simulated records, with known answers, to test that every one is caught." },
};

const r = FC.replay;
const B = AE.backtest;
const pc1 = (x) => Math.round(x * 1000) / 10 + "%";
const usd = (n) => "$" + n.toLocaleString("en-US");
const n = (x) => x.toLocaleString("en-US");
const { stock: S, po: P, markdown: M, forecast: F } = IMPACT;

// Three cards per use case, in the order a decision maker reads them: money, the shelf, the team's time.
// Money is at simulated prices: stock tied up, written off or short at cost; lost or at-risk sales at selling price.
export const KIND = { money: "Money", shelf: "On the shelf", time: "Team time" };

export const PROOF = {
  stock: {
    name: "Stock & Replenishment", href: "/#ar-cases",
    scope: "Simulated pilot: 10 stores, 40 fresh products, three nightly runs",
    items: [
      { kind: "money", v: usd(S.duplicate_cost_usd), l: `of stock not ordered twice: ${S.duplicate_orders} orders, ${n(S.duplicate_units)} units that were already on the way (at cost)`, basis: "mixed",
        vs: "Compared with a reorder-point rule that ignores open orders and inbound transfers" },
      { kind: "shelf", v: n(S.auto_released_orders), l: "low-stock shelves reordered the same night, every one at or below its reorder point", basis: "mixed" },
      { kind: "time", v: S.no_person_pct + "%", l: `of ${n(S.decisions)} replenishment decisions needed no one; the rest went to the right team with evidence`, basis: "mixed" },
    ],
  },
  po: {
    name: "PO & Shipment Exceptions", href: "/#ar-cases-po",
    scope: `One night (28 June): ${n(P.lines)} open PO lines across 10 stores`,
    items: [
      { kind: "money", v: usd(P.late_sales_usd), l: `of sales at risk flagged the same night: ${P.late_units} overdue units bound for stores already at reorder point (shelf price)`, basis: "mixed",
        vs: "Compared with finding the gap when the receipt is posted, after the delivery day" },
      { kind: "shelf", v: `${P.short_units} units`, l: `found short at the DC against the shipping notice, before stores counted on them; ${usd(P.short_cost_usd)} at cost to claim`, basis: "sim" },
      { kind: "time", v: Math.round(P.no_person_pct) + "%", l: `of open PO lines needed no one; ${P.lines - P.no_person} went to the Buyer, DC or Replenishment Lead`, basis: "mixed" },
    ],
  },
  markdown: {
    name: "Markdown & Clearance Review", href: "/#ar-cases-markdown",
    scope: `12 nights (21 June – 2 July): ${n(M.cases)} price checks on ${n(M.batches)} batches, each batch counted once`,
    items: [
      { kind: "money", v: usd(M.profit_vs_keep_usd.central), l: `more margin than keeping full price, after write-offs: ${M.batches_marked_down} batches marked down at the right moment, ${n(M.writeoff_units_avoided)} fewer units thrown away`, basis: "mixed",
        vs: `A habit rule (30% off with 2 days left) would have lost ${usd(-M.baselines.habit_30_at_2_days.central_profit)} on the same stock` },
      { kind: "shelf", v: String(M.held), l: "markdowns held back because the store needed that stock to stay on the shelf", basis: "mixed" },
      { kind: "time", v: M.no_person_pct + "%", l: "of price checks needed no one: the price stays, with the reason on file", basis: "mixed" },
    ],
  },
  forecast: {
    name: "Forecast Change Response", href: "/#ar-cases-forecast",
    scope: `12 nights (21 June – 2 July): ${F.lines} next-day deliveries, replayed against what happened next`,
    items: [
      { kind: "money", v: usd(F.released_usd), l: `lost sales avoided by re-splits released overnight, moving units between stores, never ordering more (shelf price)`, basis: "mixed",
        vs: `Another ${usd(F.suggested_usd)} if the Replenishment Lead takes the partial re-splits Accord suggests on ${F.suggested_lines} lines` },
      { kind: "shelf", v: F.released_short_change, l: `fewer units short on store shelves: ${n(F.released_units)} units, same supplier quantity, no donor store below its buffer`, basis: "mixed",
        vs: `Filling each store's forecast gap avoids more shortage but changes ${F.baseline_gap_fill.changed_lines} lines, moves ${n(F.baseline_gap_fill.units_moved)} units and leaves ${F.baseline_gap_fill.donor_below_buffer} donors short of buffer` },
      { kind: "time", v: F.no_person_pct + "%", l: `of delivery lines needed no one overnight; ${F.resplit} re-splits released within the planner’s policy`, basis: "mixed" },
    ],
  },
  assortment: {
    name: "Assortment Exit Review", href: "/use-cases/assortment-exit-review",
    scope: `Monthly review back-tested (${B.cutoff}): ${n(AE.total)} store-products in 10 stores, judged against the next 5 weeks of real sales`,
    items: [
      { kind: "shelf", v: pc1(B.accord.top_half_share), l: `of Accord’s exit list went on to sell in the top half of its category: ${B.accord.top_half_next_5_weeks} of ${B.accord.n} products`, basis: "real",
        vs: `The usual rule (bottom quarter by sales per day) listed ${B.habit.n}; ${pc1(B.habit.top_half_share)} (${B.habit.top_half_next_5_weeks}) became top-half sellers` },
      { kind: "shelf", v: String(B.fix.n), l: `products kept off the exit list because they were missing, not unwanted; ${pc1(B.fix.top_half_share)} became top-half sellers`, basis: "real" },
      { kind: "time", v: AE.run.no_person_pct + "%", l: `of ${n(AE.total)} store-products needed no one this month; ${AE.counts.exit} exits carry a plan for all four teams`, basis: "mixed" },
    ],
  },
};
