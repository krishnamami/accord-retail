import { useState } from "react";
import "./home-v2.css";
import shelfPhoto from "./assets/stock-replenishment-hero.jpg";
import markdownPhoto from "./assets/markdown-clearance-hero.jpg";
import { AE } from "./use-case-assortment-data.js";
import { IMPACT } from "./impact-data.js";

// Landing page v2 (design canvas "Landing page · v2 (replay + pilot)"). Figures come from Accord's preview runs:
// real FreshRetailNet sales with simulated supplier, price and batch data. Nothing here is an approved recommendation.

const Arrow = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const STATUS = { live: ["Live", "is-live"], preview: ["Preview", "is-preview"], design: ["In design", "is-design"] };
const Status = ({ kind }) => <span className={"ar2-status " + STATUS[kind][1]}>{STATUS[kind][0]}</span>;

const OFFERINGS = [
  {
    key: "inv", label: "Inventory & Supply", icon: "M2 13V6l6-4 6 4v7M6 13V9h4v4", badge: "30 of 1,120 PO lines needed a person",
    title: "Inventory & Supply",
    desc: "Keep shelves stocked: every replenishment order and every inbound supplier line is checked against the stores that need it, and the exceptions go to the team that can fix them.",
    cases: [
      { name: "Stock & Replenishment", q: "Should tonight’s replenishment order go out, or who checks it first?", href: "#ar-cases" },
      { name: "PO & Shipment Exceptions", q: "Which supplier PO lines need action tonight, and who owns them?", href: "#ar-cases-po" },
    ],
    connected: "store positions published here are read by Pricing & Promotions before any markdown.",
  },
  {
    key: "plan", label: "Merchandise & Supply Planning", icon: "M2 13h12M3 10l3-3 3 2 4-5",
    badge: IMPACT.forecast.released_short_change + " fewer units short, same supplier order",
    title: "Merchandise & Supply Planning",
    desc: "Respond when plans change, without ordering more. Each night, when the forecast moves, tomorrow’s deliveries are re-split between stores before the DC cuts off: the supplier quantity never changes and no donor store drops below its buffer. Each month, slow sellers are told apart from products that were simply missing from the shelf, before anything leaves the range.",
    cases: [{ name: "Forecast Change Response", q: "Keep tomorrow’s store split, re-split it, or escalate a stock-out?", href: "#ar-cases-forecast" },
      { name: "Assortment Exit Review", q: "Cut this slow seller, restock it, or give it another month?", href: "/use-cases/assortment-exit-review" }],
    connected: "reads the store positions Inventory & Supply publishes; every exit carries actions for Replenishment, Buying, Pricing and Demand Planning.",
  },
  {
    key: "pricing", label: "Pricing & Promotions", icon: "M8.5 1.5h5v5l-7 7-5-5zM11 4.5h.01", badge: "4,666 price decisions checked",
    title: "Pricing & Promotions",
    desc: "Set prices and markdowns that clear stock in time, inside your margin floors, without selling what replenishment is counting on. Every price is tested against a slow, normal and busy week with our own demand forecast.",
    cases: [{ name: "Markdown & Clearance Review", q: "Keep the price or mark down before stock expires, and how deep?", href: "#ar-cases-markdown" }],
    connected: "held when Inventory & Supply shows the same store and product at or below its reorder point.",
    partner: true,
  },
  {
    key: "cx", label: "Customer Experience", icon: "M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 14c.6-2.6 2.6-4 5-4s4.4 1.4 5 4", badge: "In design",
    title: "Customer Experience",
    desc: "Bring customer-facing decisions onto the same record, so what you promise customers matches the stock, supply and prices behind it.",
    cases: [],
    more: "Two customer experience use cases are in design.",
    connected: "will read the same store, product, stock and price records as the other offerings.",
    partner: true,
  },
];

function OfferingVisual({ k }) {
  if (k === "inv") return <img className="ar2-photo" src={shelfPhoto} alt="Store associate checking a shelf with a scanner" />;
  if (k === "plan") return (
    <div className="ar2-visual-dark is-slate is-stack" role="img" aria-label="Nightly: tomorrow’s delivery re-split between stores after a forecast change. Monthly: a slow seller with weak sales per hour on the shelf exits, while one that was often off the shelf is restocked.">
      <svg viewBox="0 0 360 350" className="ar2-cxsvg" aria-hidden="true">
        <g fontFamily="system-ui, sans-serif" fontSize="11" textAnchor="middle" fill="#fff">
          <text x="20" y="24" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#9fd8b4" letterSpacing=".08em">NIGHTLY · FORECAST CHANGE RESPONSE</text>
          <text x="20" y="42" textAnchor="start" fontWeight="700" fontSize="13">Same PO line, new store split</text>
          <g textAnchor="start" fontSize="9.5" fill="#c9d6de"><rect x="20" y="51" width="8" height="8" rx="2" fill="#4b6473"/><text x="32" y="59">Plan</text><rect x="64" y="51" width="8" height="8" rx="2" fill="#2f8a5f"/><text x="76" y="59">Receives</text><rect x="130" y="51" width="8" height="8" rx="2" fill="#f0b866"/><text x="142" y="59">Gives</text></g>
          <rect x="28" y="97" width="16" height="53" rx="3" fill="#4b6473"/><rect x="48" y="82" width="16" height="68" rx="3" fill="#2f8a5f"/><text x="46" y="165">Store A</text>
          <rect x="108" y="92" width="16" height="58" rx="3" fill="#4b6473"/><rect x="128" y="107" width="16" height="43" rx="3" fill="#f0b866"/><text x="126" y="165">Store B</text>
          <rect x="188" y="102" width="16" height="48" rx="3" fill="#4b6473"/><rect x="208" y="92" width="16" height="58" rx="3" fill="#2f8a5f"/><text x="206" y="165">Store C</text>
          <rect x="268" y="107" width="16" height="43" rx="3" fill="#4b6473"/><rect x="288" y="117" width="16" height="33" rx="3" fill="#f0b866"/><text x="286" y="165">Store D</text>
          <line x1="20" y1="182" x2="340" y2="182" stroke="#3a5262" strokeWidth="1"/>
          <text x="20" y="204" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#9fd8b4" letterSpacing=".08em">MONTHLY · ASSORTMENT EXIT REVIEW</text>
          <text x="20" y="222" textAnchor="start" fontWeight="700" fontSize="13">Slow seller, or empty shelf?</text>
          <g textAnchor="start" fontSize="9.5" fill="#c9d6de"><rect x="20" y="231" width="8" height="8" rx="2" fill="#4b6473"/><text x="32" y="239">Sales per day</text><rect x="104" y="231" width="8" height="8" rx="2" fill="#7fb8e8"/><text x="116" y="239">Sales per hour on the shelf</text></g>
          <text x="20" y="266" textAnchor="start">Product X</text>
          <rect x="86" y="255" width="46" height="8" rx="2" fill="#4b6473"/><rect x="86" y="266" width="50" height="8" rx="2" fill="#7fb8e8"/>
          <rect x="266" y="256" width="74" height="18" rx="9" fill="#f0b866"/><text x="303" y="269" fill="#1b2e3c" fontWeight="700" fontSize="10.5">Exit</text>
          <text x="20" y="302" textAnchor="start">Product Y</text>
          <rect x="86" y="291" width="44" height="8" rx="2" fill="#4b6473"/><rect x="86" y="302" width="150" height="8" rx="2" fill="#7fb8e8"/>
          <rect x="266" y="292" width="74" height="18" rx="9" fill="#2f8a5f"/><text x="303" y="305" fontWeight="700" fontSize="10.5">Restock</text>
          <text x="20" y="334" textAnchor="start" fontSize="10" fill="#b9cbd6">Same weak sales per day; Product Y was often off the shelf.</text>
        </g>
      </svg>
    </div>
  );
  if (k === "pricing") return <img className="ar2-photo" src={markdownPhoto} alt="Fresh fruit in a crate with a red REDUCED price card" style={{ objectPosition: "80% center" }} />;
  return (
    <div className="ar2-visual-dark is-slate" role="img" aria-label="Customer Experience will read the same store, product and stock records">
      <svg viewBox="0 0 360 240" className="ar2-cxsvg" aria-hidden="true">
        <g stroke="#4b6473" strokeWidth="1.6" fill="none"><line x1="180" y1="120" x2="70" y2="60" /><line x1="180" y1="120" x2="290" y2="60" /><line x1="180" y1="120" x2="70" y2="190" /><line x1="180" y1="120" x2="290" y2="190" /></g>
        <g fontFamily="system-ui, sans-serif" fontSize="13" textAnchor="middle">
          <rect x="120" y="98" width="120" height="44" rx="22" fill="#2f8a5f" /><text x="180" y="125" fill="#fff" fontWeight="700">Shared record</text>
          <rect x="15" y="40" width="110" height="40" rx="8" fill="#0f1d27" stroke="#9fd8b4" /><text x="70" y="65" fill="#fff">Stock</text>
          <rect x="235" y="40" width="110" height="40" rx="8" fill="#0f1d27" stroke="#f0b866" /><text x="290" y="65" fill="#fff">Price</text>
          <rect x="15" y="170" width="110" height="40" rx="8" fill="#0f1d27" stroke="#7fb8e8" /><text x="70" y="195" fill="#fff">Inbound supply</text>
          <rect x="235" y="170" width="110" height="40" rx="8" fill="#0f1d27" stroke="#c5d3da" strokeDasharray="4 3" /><text x="290" y="195" fill="#fff">Customer</text>
        </g>
      </svg>
    </div>
  );
}

function Hero() {
  const [tab, setTab] = useState("inv");
  const o = OFFERINGS.find((x) => x.key === tab);
  return (
    <section className="ar2-hero" id="ar-home">
      <div className="ar2-wrap ar2-stack">
        <div className="ar2-hero-head">
          <div className="ar2-hero-copy">
            <p className="ar2-product">Accord Retail</p>
            <h1>Turn store, supplier and price data into decisions every team can act on.</h1>
            <p className="ar2-lead"><strong>Stop your teams' decisions from undoing each other.</strong> AI recommends with the evidence, your people decide.</p>
          </div>
          <a href="#ar-offer" className="ar2-cta">Start with a replay of your data <Arrow /></a>
        </div>
        <div role="tablist" aria-label="Offerings" className="ar2-tabs">
          {OFFERINGS.map((x) => (
            <button key={x.key} type="button" role="tab" id={"ar2-tab-" + x.key} aria-selected={tab === x.key} aria-controls="ar2-offering" className="ar2-tab" onClick={() => setTab(x.key)}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d={x.icon} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {x.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="ar2-offering" aria-labelledby={"ar2-tab-" + o.key} className="ar2-panel">
          <div className="ar2-panel-media">
            <OfferingVisual k={o.key} />
            <span className="ar2-badge">{o.badge}</span>
          </div>
          <div className="ar2-panel-body">
            <h2>{o.title}</h2>
            <p className="ar2-muted">{o.desc}</p>
            <p className="ar2-strong">Use cases</p>
            <ul className="ar2-cases">
              {o.cases.map((c) => (
                <li key={c.name}>
                  <div><span className="ar2-case-name">{c.name}{c.status && <> <Status kind={c.status} /></>}</span><span className="ar2-muted ar2-small">{c.q}</span></div>
                  <a href={c.href} className="ar2-link">Explore →</a>
                </li>
              ))}
              {o.more && <li className="is-design"><div><span className="ar2-case-name">{o.more} <Status kind="design" /></span></div></li>}
            </ul>
            <p className="ar2-connected"><strong>Connected:</strong> {o.connected}</p>
            {o.partner && <a href="#ar-offer" className="ar2-link">Join as a design partner →</a>}
          </div>
        </div>
        <p className="ar2-muted ar2-note"><strong>No integration to start:</strong> one read-only extract. Works alongside your ERP, POS, warehouse and supplier systems. <a href="#ar-crossing" className="ar2-link">See one case cross three teams →</a></p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="ar2-section is-cream">
      <div className="ar2-wrap ar2-stack">
        <header className="ar2-head">
          <p className="ar2-eyebrow">WHY DECISIONS BREAK</p>
          <h2>Every team decides on its own copy of the truth.</h2>
          <p className="ar2-lead">Inventory works from the replenishment system, Procurement from the ERP and supplier portals, Pricing from spreadsheets. When one team's decision changes another's, the reason stays in an email thread.</p>
        </header>
        <div className="ar2-grid2">
          <article className="ar2-card">
            <h3 className="ar2-amber">Today</h3>
            <ul className="ar2-bullets">
              <li>A supplier ships short. The Buyer sees it in the ERP; the stores that needed those units find out from an empty shelf.</li>
              <li>Pricing marks down stock that replenishment is counting on, because the flag sat in another system.</li>
              <li>Nobody can say which version of a rule produced last Tuesday's decision.</li>
            </ul>
          </article>
          <article className="ar2-card is-green">
            <h3>With Accord</h3>
            <ul className="ar2-bullets">
              <li>The short shipment is checked against each waiting store's stock the same night, and the right owner gets the case.</li>
              <li>Pricing's workbench reads Inventory's flag for the same store and product and holds the markdown, showing the trade-off.</li>
              <li>Every decision keeps its evidence, its owner and the rule version that produced it.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

const acts = (...labels) => labels;
const CASES = {
  po: {
    label: "Inventory & Supply", spans: "Short shipment · SKU 486", bar: "Accord Retail · PO W2-SUP-10-0625, line 3 · SKU 486",
    note: "PO & Shipment Exceptions preview run, night of 28 June 2024. Supplier, shipment-notice, carrier and dock records are simulated on real FreshRetailNet store sales.",
    order: ["lead", "buyer", "dc", "inventory"],
    headline: "A short shipment became an escalation only because Inventory had already shown the stores were low.",
    flow: [
      ["buyer", "27 Jun 06:20", "Supplier ships 222 of 277, marked complete"],
      ["inventory", "27 Jun 22:04", "Stores 145, 182 and 343 at or below reorder point"],
      ["dc", "28 Jun 05:57", "222 received at the DC, none damaged"],
      ["lead", "28 Jun 22:00", "Escalated: cover 3 stores for the missing 55"],
    ],
    views: {
      lead: { name: "Replenishment Lead", role: "Decision owner tonight", context: "28 June 22:00 · PO W2-SUP-10-0625, line 3 · SKU 486", title: "Escalated: short shipment reaches exposed stores", tag: "Escalate", warn: true,
        metrics: [["55", "Units not coming"], ["3", "Stores at or below reorder point"], ["222", "Received at the DC"]],
        ai: "The supplier closed this line 55 units short. Three of the stores those units were planned for are already at or below reorder point, so the case comes to you tonight with the PO, shipment notice, dock scan and store positions attached. The Buyer’s chase is kept as a secondary reason.",
        lineage: "Procurement: confirmed 277, shipped 222 complete. DC Operations: 222 received, none damaged. Inventory: stores 145, 182 and 343 exposed.",
        actions: acts("Plan store cover", "Ask the Buyer", "View evidence") },
      buyer: { name: "Procurement", role: "Buyer", context: "28 June · PO W2-SUP-10-0625, line 3 · SKU 486", title: "Supplier shipped 55 short and closed the shipment", tag: "Supplier shortfall", warn: true,
        metrics: [["277", "Ordered and confirmed"], ["222", "Shipped, marked complete"], ["55", "Short"], ["06:00", "Due 28 June"]],
        ai: "The supplier confirmed all 277 units for 28 June, then sent one shipment of 222 marked ship-complete. The other 55 will not come on this line unless you chase them.",
        lineage: "Inventory’s positions show 3 of the 10 stores waiting on this line are already at or below reorder point, so the case is led by the Replenishment Lead. Your follow-up travels with it.",
        actions: acts("Chase the 55", "Accept the shortfall", "Add a note") },
      dc: { name: "DC Operations", role: "Receiving", context: "28 June · ASN for line 3 · SKU 486", title: "Received what the ASN said: 222, none damaged", tag: "No action", warn: false,
        metrics: [["05:19", "Truck arrived"], ["222", "Scanned at the dock"], ["0", "Damaged"]],
        ai: "The dock scan matches the supplier’s shipment notice exactly, so the shortfall is the supplier’s, not a receiving error. Nothing for DC Operations to resolve.",
        lineage: "Your receipt confirms the 222 are real, so the Replenishment Lead can plan with them.",
        actions: acts("View receipt", "Report an issue", "Add a note") },
      inventory: { name: "Inventory Operations", role: "Stock & Replenishment", context: "Close 27 June · published positions for SKU 486", title: "3 of 10 waiting stores at or below reorder point", tag: "Stores exposed", warn: true,
        metrics: [["49 / 58", "Store 145 position / reorder point"], ["72 / 73", "Store 182"], ["35 / 52", "Store 343"], ["2", "Stores with no position yet"]],
        ai: "Ten stores were planned to receive part of this line. Three are already at or below their reorder point, and two have no published position, so their exposure is unknown.",
        lineage: "Procurement’s shortfall and these positions are on the same record. The overdue balance and exposed stores send the case to the Replenishment Lead.",
        actions: acts("Open store positions", "Flag the unknown stores", "Add a note") },
    },
  },
  md: {
    label: "Pricing & Promotions", spans: "Markdown vs replenishment · SKU 841", bar: "Accord Retail · Store 145 · SKU 841",
    note: "Markdown & Clearance Review preview, 30 June 2024: real FreshRetailNet sales with simulated prices and batches; the replenishment-guard rule is signed off (release 25), and markdown recommendations are not approved.",
    order: ["pricing", "inventory"],
    headline: "Inventory’s reorder flag changed Pricing’s answer from 20% off to keep the price.",
    flow: [
      ["inventory", "29 Jun 22:04", "Store 145 at its reorder point: 29 vs 29"],
      ["pricing", "30 Jun 22:00", "20% off would win on price alone. Price kept, trade-off on record"],
    ],
    views: {
      pricing: { name: "Pricing & Merchandising", role: "Markdown & Clearance Review", context: "30 June 22:00 · Store 145 · SKU 841 · 1 day left", title: "Markdown held: replenishment needs this stock", tag: "Keep price", warn: true,
        metrics: [["28", "Units, best before 1 July"], ["20%", "Markdown that would otherwise win"], ["≈15", "Units that may expire if kept"]],
        ai: "A 20% markdown would sell more of the 28 units before they expire tomorrow. But Inventory Operations flagged this store and product at its reorder point last night, so marking down would sell stock replenishment is counting on. The price is kept and the trade-off is shown to you.",
        lineage: "Inventory Operations, close 29 June: inventory position 29 at reorder point 29, published 22:04.",
        actions: acts("Keep price", "Override with notes", "Ask Inventory Operations") },
      inventory: { name: "Inventory Operations", role: "Stock & Replenishment", context: "Close 29 June · Store 145 · SKU 841", title: "Inventory position at the reorder point", tag: "Flag reorder threshold", warn: true,
        metrics: [["29", "Inventory position"], ["29", "Reorder point"], ["22:04", "Published, 29 June"]],
        ai: "Store 145 has 29 units of SKU 841 on hand and on order, exactly at its reorder point, so replenishment flags it.",
        lineage: "Pricing reads this position at its 22:00 review the next night and holds any markdown on the same store and product.",
        actions: acts("Open position", "View order", "Add a note") },
    },
  },
};

const ROLES = [
  { role: "Category Manager", team: "Assortment", cadence: "Each month", q: "Should this slow seller leave the range, be restocked, or get another month?", gets: "An exit recommendation with the sales and availability evidence, plus the actions for replenishment, supply, pricing and planning.", proof: [AE.total.toLocaleString("en-US"), "store-products checked in our monthly Assortment preview"], href: "/use-cases/assortment-exit-review", useCase: "Assortment Exit Review" },
  { role: "Replenishment Lead", team: "Inventory Operations", q: "Which store orders go out tonight, and which stores are exposed?", gets: "Orders that need a check, with the stock, shipments and rule behind each.", proof: ["131", "cases routed in our PO & Shipment preview"], href: "#ar-cases", useCase: "Stock & Replenishment" },
  { role: "Buyer", team: "Procurement", q: "Which supplier lines are late or short, and what do I raise with the supplier?", gets: "Supplier lines that put stores at risk, ranked by the stores waiting on them.", proof: ["91", "cases routed in our PO & Shipment preview"], href: "#ar-cases-po", useCase: "PO & Shipment Exceptions" },
  { role: "DC Operations", team: "Receiving", q: "Does what arrived match what the supplier said it sent?", gets: "Receipts that don't match the ship notice, before stores count on them.", proof: ["58", "cases routed in our PO & Shipment preview"], href: "#ar-cases-po", useCase: "PO & Shipment Exceptions" },
  { role: "Pricing & Merchandising", team: "Markdowns", q: "Mark down now, and how deep, without selling stock replenishment needs?", gets: "A price per store and product, tested against a slow, normal and busy week.", proof: ["4,666", "price decisions checked in our Markdown preview"], href: "#ar-cases-markdown", useCase: "Markdown & Clearance Review" },
  { role: "Demand Planner", team: "Planning", q: "Tonight's forecast changed. Should tomorrow's delivery be split differently across stores?", gets: "Re-splits within your policy that never order more and never leave a donor store below its buffer.", proof: [String(IMPACT.forecast.resplit), "re-splits released over 12 nights in our Forecast Change preview"], href: "#ar-cases-forecast", useCase: "Forecast Change Response" },
];

function WhoFor() {
  return (
    <section className="ar2-section" id="ar-who">
      <div className="ar2-wrap ar2-stack">
        <header className="ar2-head">
          <p className="ar2-eyebrow">WHO IT'S FOR</p>
          <h2>Every owner gets their own decisions, with the evidence behind them.</h2>
          <p className="ar2-lead">Each team works in its own workspace. Accord routes each case to the person who can act on it.</p>
        </header>
        <ul className="ar2-roles">
          {ROLES.map((r) => (
            <li key={r.role} className={"ar2-role" + (r.design ? " is-design" : "")}>
              <p className="ar2-small ar2-muted">{r.team}</p>
              <h3>{r.role}</h3>
              <p className="ar2-role-q">“{r.q}”</p>
              <p className="ar2-small"><strong>{r.cadence || "Each night"}:</strong> {r.gets}</p>
              {r.proof ? <p className="ar2-role-proof"><strong>{r.proof[0]}</strong> <span>{r.proof[1]}</span></p>
                : <p className="ar2-role-proof"><Status kind="design" /></p>}
              <a href={r.href} className="ar2-link">{r.design ? "Join as a design partner →" : r.useCase + " →"}</a>
            </li>
          ))}
        </ul>
        <p className="ar2-muted ar2-small">Preview figures: real FreshRetailNet sales with simulated supplier, price and batch data.</p>
      </div>
    </section>
  );
}

function Crossing() {
  const [caseId, setCaseId] = useState("po");
  const [dept, setDept] = useState("lead");
  const cur = CASES[caseId];
  const d = cur.views[dept] ? dept : cur.order[0];
  const v = cur.views[d];
  return (
    <section className="ar2-section" id="ar-crossing">
      <div className="ar2-wrap ar2-stack">
        <header className="ar2-head">
          <p className="ar2-eyebrow">DECISIONS THAT CROSS TEAMS</p>
          <h2>Every team works in its own workspace. Decisions cross over on the same record.</h2>
          <p className="ar2-lead">Each step below is a different team, in the order it happened. Pick one to see its screen.</p>
        </header>
        <div className="ar2-casebtns" role="group" aria-label="Decisions">
          {Object.entries(CASES).map(([k, c]) => (
            <button key={k} type="button" aria-pressed={caseId === k} className="ar2-casebtn" onClick={() => { setCaseId(k); setDept(c.order[0]); }}>
              <span className="ar2-strong">{c.label}</span><span className="ar2-small">{c.spans} · {c.flow.length} teams</span>
            </button>
          ))}
        </div>
        <p className="ar2-crossline">{cur.headline}</p>
        <div className="ar2-app">
          <div className="ar2-app-bar"><span /><span /><span /><em>{cur.bar}</em></div>
          <ol className="ar2-flow" aria-label="How the decision crossed teams, in time order">
            {cur.flow.map(([k, when, what], i) => (
              <li key={k}>
                {i > 0 && <span className="ar2-flow-arrow" aria-hidden="true">→</span>}
                <button type="button" aria-pressed={d === k} className={"ar2-flow-step" + (i === cur.flow.length - 1 ? " is-decision" : "")} onClick={() => setDept(k)}>
                  <span className="ar2-flow-when">{when} · {i === cur.flow.length - 1 ? "decides" : "step " + (i + 1)}</span>
                  <span className="ar2-strong">{cur.views[k].name}</span>
                  <span className="ar2-small">{what}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="ar2-app-body">
            <div className="ar2-app-main" role="tabpanel">
              <div className="ar2-app-title">
                <div><p className="ar2-small ar2-muted">{v.context}</p><h3>{v.title}</h3></div>
                <span className={"ar2-tag" + (v.warn ? " is-warn" : "")}>{v.tag}</span>
              </div>
              <div className="ar2-metrics">{v.metrics.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div>
              <div className="ar2-box"><p className="ar2-label">AI EXPLANATION</p><p>{v.ai}</p></div>
              <div className="ar2-box is-green"><p className="ar2-label">HOW IT CONNECTS</p><p>{v.lineage}</p></div>
              <div className="ar2-actions">{v.actions.map((a, i) => <button key={a} type="button" className={i === 0 ? "ar2-btn" : "ar2-btn is-ghost"}>{a}</button>)}</div>
            </div>
          </div>
        </div>
        <p className="ar2-muted ar2-small">{cur.note}</p>
      </div>
    </section>
  );
}

const GRAPH_PATH = [
  ["PO & SHIPMENT", "PO line 0625/3", "wb02"], ["PO & SHIPMENT", "Confirmation · 277", "wb02"], ["PO & SHIPMENT", "Ship notice · 222 complete", "wb02"],
  ["PO & SHIPMENT", "Dock scan · 222", "wb02"], ["STOCK & REPLENISHMENT", "Store positions · 145, 182, 343", "wb01"], ["DECISION", "Escalate · Replenishment Lead", "decision"],
];

function HowItWorks() {
  const steps = [
    ["Same definitions everywhere.", "On hand, available and on order mean one thing, and product IDs match across systems."],
    ["AI explains, answers and drafts. People approve.", "Every case comes with a plain-language explanation; ask “why” in Delivery Studio and it follows the connected records across workbenches; AI drafts rules for your team to sign off. It never approves anything on its own."],
    ["Rules change only by sign-off.", "Thresholds, owners and margin floors are versioned, and each change is replayed against history before it goes live."],
    ["Each new use case starts ahead.", "PO & Shipment Exceptions and Markdown & Clearance Review both reused Store, Product and the published store position from Stock & Replenishment instead of rebuilding them."],
  ];
  return (
    <section className="ar2-section is-navy" id="ar-how">
      <div className="ar2-wrap ar2-how">
        <div className="ar2-how-copy">
          <p className="ar2-eyebrow is-light">HOW IT WORKS</p>
          <h2>One map of your business. AI that shows its work.</h2>
          <p className="ar2-lead is-light">Accord builds a shared map of how your retail operation works, called an ontology: stores, products, orders, shipments, batches, prices, and the rules between them. Every workbench and every AI agent works from it, so they stop disagreeing about what “available” means.</p>
          <ol className="ar2-steps">{steps.map(([t, b], i) => <li key={t}><span>{i + 1}</span><p><strong>{t}</strong> {b}</p></li>)}</ol>
        </div>
        <div className="ar2-how-graph">
          <svg viewBox="0 0 640 450" role="img" aria-label="Simplified ontology: Store and Product at the centre, linked to order lines, shipment notices, receipts, store positions, batch counts, sales, prices, margin floors and the markdown policy">
            <g stroke="#4b6473" strokeWidth="1.6" fill="none">
              {[[250,200,390,200],[250,200,110,90],[390,200,110,90],[110,90,260,50],[110,90,90,230],[250,200,150,360],[390,200,150,360],[250,200,320,330],[390,200,320,330],[390,200,530,90],[390,200,560,230],[390,200,560,320],[560,320,470,380]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}
            </g>
            <g fontFamily="system-ui, sans-serif" fontSize="13" textAnchor="middle">
              <rect x="186" y="176" width="128" height="48" rx="24" fill="#2f8a5f" /><text x="250" y="205" fill="#fff" fontWeight="700" fontSize="15">Store</text>
              <rect x="326" y="176" width="128" height="48" rx="24" fill="#2f8a5f" /><text x="390" y="205" fill="#fff" fontWeight="700" fontSize="15">Product</text>
              {[[46,70,128,"Order line","#7fb8e8"],[196,30,128,"Ship notice","#7fb8e8"],[26,210,128,"DC receipt","#7fb8e8"],[76,340,148,"Store position","#9fd8b4"],[250,310,140,"Batch count","#f0b866"],[466,70,128,"Sales by hour","#f0b866"],[490,210,140,"Price and cost","#f0b866"],[500,296,120,"Margin floor","#f0b866"],[400,360,140,"Markdown policy","#f0b866"]].map(([x, y, w, t, c]) => (
                <g key={t}><rect x={x} y={y} width={w} height="40" rx="8" fill="#17303f" stroke={c} strokeWidth="1.5" /><text x={x + w / 2} y={y + 25} fill="#fff">{t}</text></g>
              ))}
            </g>
            <g fontFamily="system-ui, sans-serif" fontSize="12" fill="#c5d3da">
              <rect x="24" y="420" width="12" height="12" rx="3" fill="none" stroke="#9fd8b4" strokeWidth="1.5" /><text x="42" y="431">Stock &amp; Replenishment</text>
              <rect x="210" y="420" width="12" height="12" rx="3" fill="none" stroke="#7fb8e8" strokeWidth="1.5" /><text x="228" y="431">PO &amp; Shipment Exceptions</text>
              <rect x="420" y="420" width="12" height="12" rx="3" fill="none" stroke="#f0b866" strokeWidth="1.5" /><text x="438" y="431">Markdown &amp; Clearance</text>
            </g>
          </svg>
        </div>
        <div className="ar2-ask">
          <p className="ar2-eyebrow is-light">ASK WHY, ACROSS EVERY WORKBENCH</p>
          <p className="ar2-lead is-light">Ask Delivery Studio in plain language. It answers by tracing connected decisions across every workbench, and shows the path.</p>
          <div className="ar2-chat">
            <p className="ar2-q">Why did PO W2-SUP-10-0625 line 3 go to the Replenishment Lead tonight?</p>
            <div className="ar2-a">
              <p>The supplier confirmed all 277 units for 28 June 06:00, then shipped 222 and marked the shipment complete. The DC received 222, none damaged. The 55 still owed were planned for stores that are already low: in the 27 June publication, stores 145, 182 and 343 were at or below their reorder points. An overdue line that reaches exposed stores goes to the Replenishment Lead; the shortfall stays with the Buyer as a second reason.</p>
              <div className="ar2-chips">
                {["EDI 855 · 25 Jun 15:55", "EDI 856 · 27 Jun 06:20", "DC scan · 28 Jun 05:57", "Store positions · close 27 Jun"].map((c) => <span key={c}>{c}</span>)}
                <span className="is-rule">Rule: overdue line, exposed stores</span>
              </div>
            </div>
            <div className="ar2-path-wrap">
              <p className="ar2-label">PATH FOLLOWED IN THE DECISION GRAPH</p>
              <ol className="ar2-path" aria-label="Graph path from the purchase order line to tonight's decision">
                {GRAPH_PATH.map(([wb, label, kind], i) => [
                  i > 0 && <li key={label + "-arrow"} className="ar2-path-arrow" aria-hidden="true">→</li>,
                  <li key={label} className={"is-" + kind}><span className="ar2-path-wb">{wb}</span><span>{label}</span></li>,
                ])}
              </ol>
              <p className="ar2-small ar2-muted">Answer built by following the decision graph for that night's preview run. The store positions node comes from Stock &amp; Replenishment; the rest from PO &amp; Shipment Exceptions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const READOUT = [["Replenishment Lead", 131], ["Buyer", 91], ["DC Operations", 58], ["Master Data", 25]];

function Offer({ onRequest }) {
  return (
    <section className="ar2-section is-cream" id="ar-offer">
      <div className="ar2-wrap ar2-offer">
        <div className="ar2-stack">
          <header className="ar2-head">
            <p className="ar2-eyebrow">HOW TO START · THE DECISION REPLAY</p>
            <h2>See it on your own data before you commit.</h2>
            <ul className="ar2-scope" aria-label="What a Decision Replay covers"><li><strong>1</strong> decision that crosses two teams</li><li><strong>Read-only</strong> snapshot of its history</li><li><strong>1</strong> readout with your owners</li></ul>
            <p className="ar2-lead">Pick one decision that crosses two teams. We start with a replay of its history, then run a shadow pilot beside your teams. Nothing in your systems changes at any point.</p>
          </header>
          <div className="ar2-grid2">
            <article className="ar2-card"><p className="ar2-step">STEP 1 · REPLAY</p><h3>Your history, night by night</h3><p className="ar2-muted">You share a read-only snapshot of one decision's history. We replay each night using only what was known at that night's cutoff.</p><p><strong>You see:</strong> what each team would have been asked to do, by whom, with what evidence, and where decisions collided.</p></article>
            <article className="ar2-card"><p className="ar2-step">STEP 2 · SHADOW PILOT</p><h3>Beside your teams, every night</h3><p className="ar2-muted">Accord runs on a nightly snapshot at your review cutoff. Your owners see its recommendations next to their own decisions. No orders or prices are changed.</p><p><strong>You measure:</strong> what it caught, where it agreed with your teams, and the time spent checking exceptions.</p></article>
          </div>
          <div>
            <p className="ar2-label">WHAT YOU PROVIDE</p>
            <p className="ar2-muted">One decision and its owners · a read-only snapshot of its recent history from the systems involved · the rules and policies your team uses today</p>
            <div className="ar2-pills"><span>No integration</span><span>Nothing changed in your systems</span><span>Scope and terms agreed first</span></div>
          </div>
          <div className="ar2-readout">
            <div className="ar2-readout-bar"><strong>Sample replay readout</strong><span>From our 12-night PO &amp; Shipment Exceptions preview</span></div>
            <div className="ar2-metrics is-pad">
              <div><strong>12,720</strong><span>PO line checks</span></div>
              <div><strong>12,415</strong><span>Needed nobody</span></div>
              <div className="is-warn"><strong>131</strong><span>Overdue lines reaching low stores</span></div>
              <div><strong>305</strong><span>Cases routed to an owner</span></div>
            </div>
            <div className="ar2-bars">
              <p className="ar2-label">CASES BY OWNER</p>
              {READOUT.map(([o, n]) => <div key={o}><span>{o}</span><i style={{ width: Math.round((n / 131) * 240) + "px" }} /><b>{n}</b></div>)}
              <p className="ar2-small ar2-muted">Your readout adds what your teams actually did on each night, side by side.</p>
            </div>
          </div>
        </div>
        <form className="ar2-form" aria-labelledby="ar2-form-title" onSubmit={(e) => { e.preventDefault(); onRequest(); e.currentTarget.reset(); }}>
          <h3 id="ar2-form-title">Request a replay</h3>
          <label>Name<input type="text" autoComplete="name" required /></label>
          <label>Work email<input type="email" autoComplete="email" required /></label>
          <label>Company and role<input type="text" autoComplete="organization" required /></label>
          <label>Which decision?<select defaultValue="Store replenishment"><option>Store replenishment</option><option>Late or short supplier POs</option><option>Markdowns and clearance</option><option>Assortment exits and availability</option><option>Something else</option></select></label>
          <button type="submit" className="ar2-btn is-big">Request a replay</button>
          <p className="ar2-small ar2-muted">You talk directly with the team building Accord. We use these details only to reply about your replay, and agree the snapshot and data-sharing terms before anything is sent.</p>
        </form>
      </div>
    </section>
  );
}

function Faq() {
  const qa = [
    ["Does Accord replace our planning or pricing tools?", "No. Your replenishment, planning and pricing tools keep producing their outputs. Accord reads them with the records around them and connects the decisions across teams."],
    ["Which systems does it read from?", "ERP, point of sale, warehouse, supplier EDI and ASN, and carrier feeds, through read-only connections such as Snowflake, Databricks, PostgreSQL and REST APIs."],
    ["Can I see why a recommendation was made?", "Yes. Each one links to its source records, the evidence used, the rule version that fired and a plain-language explanation."],
    ["What does a replay involve?", "One decision, a read-only snapshot of its history and a readout session with your team. We agree the scope, timing and terms with you before any data is shared."],
    ["How is Accord priced after the pilot?", "As a hosted service, or as an enterprise deployment with an on-premises option. Contact us for terms."],
  ];
  return (
    <section className="ar2-section" id="ar-faq">
      <div className="ar2-wrap ar2-faq">
        <div className="ar2-stack-sm">
          <h2>Safe by design</h2>
          <p className="ar2-muted"><strong>Read-only.</strong> Accord reads from your systems and never writes orders or prices back.</p>
          <p className="ar2-muted"><strong>People decide.</strong> Every recommendation has a named owner who approves, denies or overrides with notes.</p>
          <p className="ar2-muted"><strong>Every decision is on record.</strong> Evidence, owner and rule version are kept, and any past night can be replayed.</p>
          <p className="ar2-muted"><strong>Access by role.</strong> Who sees which stores' evidence, who approves and who changes rules is agreed during setup.</p>
          <p className="ar2-muted"><strong>Your data.</strong> Where the snapshot is hosted and how long it is kept are agreed in writing before anything is shared.</p>
        </div>
        <div className="ar2-stack-sm" id="ar-pricing">
          <h2>Common questions</h2>
          {qa.map(([q, a]) => <details key={q} name="ar2-faq"><summary>{q}</summary><p className="ar2-muted">{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export default function HomeV2({ onRequest }) {
  return (
    <div className="ar2" data-landing>
      <Hero />
      <Problem />
      <WhoFor />
      <Crossing />
      <HowItWorks />
      <Offer onRequest={onRequest} />
      <Faq />
      <section className="ar2-band">
        <div className="ar2-wrap ar2-band-row">
          <h2>Bring one decision that crosses two teams. We'll show you what your teams would have caught.</h2>
          <a href="#ar-offer" className="ar2-cta is-white">Request a replay</a>
        </div>
      </section>
    </div>
  );
}
