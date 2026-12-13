// Every headline number on the use-case pages, with what it rests on. ProofBar and the "How we test" docs article both
// read from here, so a number and its source label can't drift apart. Figures are copied from each page's verified run
// (Stock & Replenishment, PO & Shipment Exceptions, Markdown) or read from the generated WB05 data (Forecast Change).
import { FC } from "./use-case-forecast-data.js";
import { IMPACT } from "./impact-data.js";

export const DATASET = {
  name: "FreshRetailNet-50K",
  by: "Dingdong",
  url: "https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K",
  paper: "https://arxiv.org/abs/2505.16319",
  license: "CC BY 4.0",
  scale: "898 stores, 863 products, hourly sales with hourly in-stock status",
  used: "10 stores and 40 fresh products from it",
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
      { kind: "money", v: usd(S.duplicate_cost_usd), l: `of stock not ordered twice: ${S.duplicate_orders} orders, ${n(S.duplicate_units)} units that were already on the way (at cost)`, basis: "mixed" },
      { kind: "shelf", v: n(S.auto_released_orders), l: "low-stock shelves reordered the same night, every one at or below its reorder point", basis: "mixed" },
      { kind: "time", v: S.no_person_pct + "%", l: `of ${n(S.decisions)} replenishment decisions needed no one; the rest went to the right team with evidence`, basis: "mixed" },
    ],
  },
  po: {
    name: "PO & Shipment Exceptions", href: "/#ar-cases-po",
    scope: `One night (28 June): ${n(P.lines)} open PO lines across 10 stores`,
    items: [
      { kind: "money", v: usd(P.late_sales_usd), l: `of sales at risk flagged the same night: ${P.late_units} overdue units bound for stores already at reorder point (shelf price)`, basis: "mixed" },
      { kind: "shelf", v: `${P.short_units} units`, l: `found short at the DC against the shipping notice, before stores counted on them; ${usd(P.short_cost_usd)} at cost to claim`, basis: "sim" },
      { kind: "time", v: Math.round(P.no_person_pct) + "%", l: `of open PO lines needed no one; ${P.lines - P.no_person} went to the Buyer, DC or Replenishment Lead`, basis: "mixed" },
    ],
  },
  markdown: {
    name: "Markdown & Clearance Review", href: "/#ar-cases-markdown",
    scope: `12 nights (21 June – 2 July): ${n(M.cases)} store–product price checks`,
    items: [
      { kind: "money", v: usd(M.writeoff_cost_avoided_usd), l: `less stock written off (at cost): ${n(M.writeoff_units_avoided)} units saved by ${M.recommended} well-timed markdowns`, basis: "mixed" },
      { kind: "shelf", v: String(M.held), l: "markdowns held back because the store needed that stock to stay on the shelf", basis: "mixed" },
      { kind: "time", v: M.no_person_pct + "%", l: "of price checks needed no one: the price stays, with the reason on file", basis: "mixed" },
    ],
  },
  forecast: {
    name: "Forecast Change Response", href: "/#ar-cases-forecast",
    scope: `12 nights (21 June – 2 July): ${F.lines} next-day deliveries, replayed against what happened next`,
    items: [
      { kind: "money", v: usd(F.lost_sales_avoided_usd), l: "lost sales avoided by moving units between stores, never ordering more (shelf price)", basis: "mixed" },
      { kind: "shelf", v: F.short_change_all.replace(/^[-+]/, ""), l: `fewer units short on store shelves: ${n(F.short_units_avoided)} units, same supplier quantity`, basis: "mixed" },
      { kind: "time", v: F.no_person_pct + "%", l: `of delivery lines needed no one overnight; ${F.resplit} re-splits released within the planner’s policy`, basis: "mixed" },
    ],
  },
};
