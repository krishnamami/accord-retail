import React, { useEffect, useRef, useState } from "react";
import ProofBar from "./ProofBar.jsx";
import "./use-case-po.css";
import heroImg from "./assets/po-shipment-exceptions-hero.jpg";
import { PO_CASES } from "./use-case-po-data.js";

// Turns a CSS declaration string into a React style object.
const styleCache = new Map();
function css(text) {
  if (!text) return undefined;
  let style = styleCache.get(text);
  if (!style) {
    style = {};
    for (const part of text.split(";")) {
      const at = part.indexOf(":");
      if (at < 0) continue;
      const prop = part.slice(0, at).trim();
      const value = part.slice(at + 1).trim();
      if (!prop) continue;
      style[prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase())] = value;
    }
    styleCache.set(text, style);
  }
  return style;
}

const TOUR_MS = 6000;
const QUEUES = [
  { key: "late", line: "orders are late and a store is low", hint: "Replenishment Lead decides", label: "Late, store at risk", question: "Can the stores wait for these units?", tag: "Escalate", tagStyle: "background: #f8ddd3; color: #6b2412" },
  { key: "eta", line: "shipments will land late at a low store", hint: "Replenishment Lead decides", label: "Arriving late, store at risk", question: "Can the stores wait for the late delivery?", tag: "Escalate", tagStyle: "background: #f8ddd3; color: #6b2412" },
  { key: "evidence", line: "lines have records that disagree", hint: "Buyer checks with the supplier", label: "Records disagree", question: "Which record is right?", tag: "Review evidence", tagStyle: "background: #fbe6bd; color: #5c3a00" },
  { key: "receipt", line: "deliveries were counted short at the DC", hint: "DC Ops recounts", label: "Counted short", question: "How many units actually arrived?", tag: "Resolve receipt", tagStyle: "background: #dbe8f8; color: #173f73" },
  { key: "item", line: "supplier items match two products", hint: "Master Data fixes the match", label: "Item matches two products", question: "Which product is this?", tag: "Resolve item match", tagStyle: "background: #ece3f6; color: #47276b" },
  { key: "chase", line: "shipments need a status or a new date", hint: "Buyer chases the supplier", label: "Needs a status or new date", question: "When will it arrive?", tag: "Chase supplier", tagStyle: "background: #fbe6bd; color: #5c3a00" },
];
const ITEMS = Object.fromEntries(QUEUES.map((q) => [q.key, PO_CASES.filter((d) => d.q === q.key)]));
const TOTAL = PO_CASES.length;
const RULE_STYLE = { Pass: "color: #13573b; font-weight: 700", Fired: "color: #9a5b00; font-weight: 700", Held: "color: #5b7064; font-weight: 700" };
const STEP_BASE = "display: inline-flex; align-items: center; border-radius: 8px; padding: 9px 14px; ";
const ROW_BASE = "display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 8px 10px; border-radius: 8px; font-family: inherit; text-align: left; cursor: pointer; min-height: 44px; ";
const QUEUE_BASE = "display: flex; align-items: center; gap: 12px; text-align: left; width: 100%; border-radius: 8px; padding: 10px 12px; min-height: 44px; font-family: inherit; font-size: 14px; cursor: pointer; ";

function tile(m) {
  return m.w
    ? { v: m.v, l: m.l, box: "background: #fdf0d6; border-radius: 10px; padding: 12px; text-align: center", num: "font-size: 24px; font-weight: 700; color: #5c3a00; line-height: 1.15", lab: "font-size: 13px; color: #5c4510" }
    : { v: m.v, l: m.l, box: "background: #e6f3ea; border-radius: 10px; padding: 12px; text-align: center", num: "font-size: 24px; font-weight: 700; color: #0c3f2a; line-height: 1.15", lab: "font-size: 13px; color: #3d5446" };
}

function useWorkbench(hoverRef) {
  const [st, setSt] = useState({ picked: "late", sel: 0, full: false, auto: true, flip: false });
  const setState = (patch) => setSt((prev) => ({ ...prev, ...patch }));
  const picked = QUEUES.find((q) => q.key === st.picked) || QUEUES[0];
  const queues = QUEUES.map((x) => ({
    label: x.line, hint: x.hint, count: ITEMS[x.key].length, playing: x.key === picked.key && st.auto,
    pick: () => setState({ picked: x.key, sel: 0, auto: false, flip: !st.flip }),
    style: QUEUE_BASE + (x.key === picked.key ? "background: #d4eedc; border: 0; border-left: 3px solid #13573b; color: #0c3f2a; font-weight: 600" : "background: transparent; border: 0; border-left: 3px solid transparent; color: #10241b"),
  }));
  const list = ITEMS[picked.key];
  const sel = Math.min(st.sel || 0, list.length - 1);
  const it = list[sel];
  const rows = list.map((x, i) => ({
    name: x.name, fact: x.fact, pick: () => setState({ sel: i, auto: false, flip: !st.flip }),
    style: ROW_BASE + (i === sel ? "background: #d4eedc; border: 1px solid #13573b; color: #0c3f2a" : "background: #fff; border: 1px solid #e3ebe5; color: #10241b"),
  }));
  const n = it.path.length;
  const c = {
    step: "Reason " + (QUEUES.indexOf(picked) + 1) + " of " + QUEUES.length + " · " + list.length + " of " + TOTAL + " · " + picked.label,
    question: picked.question, tag: picked.tag,
    tagStyle: picked.tagStyle + "; border-radius: 8px; padding: 9px 16px; font-weight: 600; font-size: 15px; white-space: nowrap",
    title: it.title, sub: it.head + " · owner " + it.owner, tiles: it.metrics.map(tile),
    steps: it.path.map((label, i) => ({ label, notFirst: i > 0, style: STEP_BASE + (i === n - 1 ? "border: 1px solid #13573b; background: #d4eedc; color: #0c3f2a" : i === n - 2 ? "border: 1px solid #e8c77d; background: #fff8ea; color: #5c3a00" : "border: 1px solid #b9d6c2; background: #fff; color: #10241b") })),
    hasStores: it.stores.length > 0, stores: it.stores, ev: it.ev,
    ruleList: it.rules.map((r) => ({ status: r[0], text: r[1], style: RULE_STYLE[r[0]] })),
    why: it.why, hasAlso: !!it.also, also: it.also, rec: it.rec, ownerCaps: it.owner.toUpperCase(),
    b1: it.btn[0], b2: it.btn[1], b3: it.btn[2], follow: it.follow,
  };
  const full = !!st.full;
  const shadow = "box-shadow: 0 30px 70px rgba(12, 63, 42, .22), 0 6px 16px rgba(0, 0, 0, .08); background: #fff; border: 1px solid #cfe3d6; border-radius: 14px; overflow: hidden; ";
  const win = full ? shadow + "position: fixed; inset: 24px; z-index: 41; overflow: auto" : shadow;
  const panelStyle = "flex: 999 1 460px; min-width: 0; padding: 22px 26px; display: flex; flex-direction: column; gap: 20px; animation: " + (st.flip ? "wbInA" : "wbInB") + " .45s ease-out";
  const advance = () => {
    if (!st.auto) return;
    const next = QUEUES[(QUEUES.indexOf(picked) + 1) % QUEUES.length].key;
    setState({ picked: next, sel: 0, flip: !st.flip });
  };
  return {
    advance, queues, rows, countLine: list.length + " " + picked.line, c, full, win, panelStyle,
    autoLabel: st.auto ? "❚❚ Pause tour" : "▶ Play tour", toggleAuto: () => setState({ auto: !st.auto }),
    hoverOn: () => { hoverRef.current = true; }, hoverOff: () => { hoverRef.current = false; },
    toggleLabel: full ? "Close ✕" : "Full screen ↗", close: () => setState({ full: false }), toggle: () => setState({ full: !full }),
  };
}

export default function UseCasePOExceptions() {
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const windowRef = useRef(null);
  const [tick, setTick] = useState(0);
  const view = useWorkbench(hoverRef);
  const { queues, rows, countLine, c, full, win, panelStyle, autoLabel, toggleAuto, hoverOn, hoverOff, toggleLabel, close, toggle } = view;

  // Tour: step to the next reason every few seconds while the workbench is on screen and not hovered.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (hoverRef.current || visibleRef.current === false || motion.matches) return;
      setTick((t) => t + 1);
    }, TOUR_MS);
    let io;
    if (windowRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        visibleRef.current = entries[0].isIntersecting && entries[0].intersectionRatio > 0.4;
      }, { threshold: [0, 0.4, 0.8] });
      io.observe(windowRef.current);
    }
    return () => { clearInterval(timer); if (io) io.disconnect(); };
  }, []);
  useEffect(() => { if (tick) view.advance(); }, [tick]);

  return (
    <div className="ucs ucpo">
<nav aria-label="Breadcrumb" style={css("font-size: 13px; color: #5b7064; display: flex; gap: 8px; flex-wrap: wrap")}><a href="#ar-cases" style={css("color: #5b7064; text-decoration: none")}>Use Cases</a><span aria-hidden="true">›</span><a href="#ar-cases" style={css("color: #5b7064; text-decoration: none")}>Inventory &amp; Supply</a><span aria-hidden="true">›</span><span aria-current="page" style={css("color: #10241b; font-weight: 600")}>PO &amp; Shipment Exceptions</span></nav>

<section style={css("display: flex; flex-wrap: wrap; background: #f6f4ef; border-radius: 16px; overflow: hidden")}>
<div style={css("flex: 1 1 380px; padding: 32px 36px; display: flex; flex-direction: column; justify-content: center; gap: 14px")}>
<span style={css("display: flex; gap: 8px; flex-wrap: wrap")}><span style={css("background: #d9efdf; color: #13573b; font-size: 12px; font-weight: 700; letter-spacing: .06em; border-radius: 999px; padding: 6px 14px")}>PO &amp; SHIPMENT EXCEPTIONS</span></span>
<h1 style={css("font-size: 44px; line-height: 1.08; letter-spacing: -.02em; color: #0c3f2a")}>From a Late PO<br />to the Shelf It Would Empty</h1>
<p style={css("font-size: 17px; color: #3d5446")}>Supplier confirmations come late or not at all. Shipment notices go missing, carriers slip, and stock is sometimes received before it was ever shipped. Buyers chase every open line the same way, while the one that is about to empty a store waits in the pile.</p>
<p style={css("font-size: 17px; color: #3d5446")}>PO &amp; Shipment Exceptions checks every open PO line every night against the supplier’s promise, the shipment notice, the carrier and the DC receipt. It knows which stores each line was ordered for, so the late lines that will leave a shelf empty go to the top, and every exception reaches the team that can fix it.</p>
<button type="button" data-request-demo style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; align-self: flex-start; margin-top: 6px; border: 0; cursor: pointer; font-family: inherit")}>Request a demo</button>
</div>
<div style={css("flex: 1 1 380px; min-width: 0; min-height: 420px; position: relative; overflow: hidden; background: #dfe6e2")}><img src={heroImg} alt="Truck reversing to a distribution centre loading dock" style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 40% center; display: block")} /></div>
</section>

<section style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px")}>
<div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>Every open line, every night</h3><p style={css("font-size: 14px; color: #3d5446")}>Each PO line is checked against its promise, shipment notice, carrier status and DC receipt before 22:00.</p></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>Store exposure first</h3><p style={css("font-size: 14px; color: #3d5446")}>Late lines ordered for a store at or below its reorder point go to the Replenishment Lead first.</p></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>Two clocks, no hindsight</h3><p style={css("font-size: 14px; color: #3d5446")}>Each fact is used only from the time it was available, so tonight’s decision never relies on tomorrow’s data.</p></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.5c2.8 0 5 1.6 5 4.5"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>The team that can fix it</h3><p style={css("font-size: 14px; color: #3d5446")}>Buyers chase suppliers, DC Ops plans the dock, and the Replenishment Lead decides when a store is at risk.</p></div>
</section>

<section style={css("display: flex; flex-direction: column; gap: 10px; margin-top: 8px")}>
<div style={css("display: flex; flex-direction: column; gap: 6px; max-width: 860px")}><h2 style={css("font-size: 26px; color: #0c3f2a")}>Inside the workbench</h2>
<p style={css("font-size: 15px; color: #3d5446")}>The release 20 serving run for Friday 28 June, checked at 22:00 store time with only the data that had arrived by then. Every line below is real; pick a reason, then a line, to see why it landed there.</p></div>
{full && (<><div onClick={close} style={css("position: fixed; inset: 0; background: rgba(12, 32, 24, .6); z-index: 40")}></div></>)}
<div id="po-window" ref={windowRef} onMouseEnter={hoverOn} onMouseLeave={hoverOff} style={css(win)}>
<div style={css("background: #11281f; padding: 14px 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px")}>
<span style={css("font-weight: 700; font-size: 18px; color: #d4eedc")}>Accord · PO &amp; Shipment Exceptions</span>
<span style={css("display: flex; align-items: center; gap: 14px; font-size: 13px; color: #b9d6c2")}>
<span style={css("display: inline-flex; align-items: center; gap: 6px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #9fe3bd")}></span>Fri 28 Jun · 22:00 check</span>
<button type="button" onClick={toggleAuto} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{autoLabel}</button>
<button type="button" onClick={toggle} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{toggleLabel}</button>
</span>
</div>
<div style={css("display: flex; flex-wrap: wrap; background: #fbfaf7")}>

<nav aria-label="Workbench queues" style={css("flex: 1 1 230px; max-width: 280px; border-right: 1px solid #e3ebe5; padding: 14px 12px; display: flex; flex-direction: column; gap: 4px; font-size: 14px")}>
<div style={css("padding: 4px 12px 10px; border-bottom: 1px solid #e3ebe5; margin-bottom: 6px")}>
<p style={css("font-size: 13px; color: #5b7064")}>Tonight Accord checked</p>
<p style={css("font-size: 20px; font-weight: 700; color: #0c3f2a")}>1,120 PO lines</p>
<div style={css("display: flex; height: 8px; border-radius: 4px; overflow: hidden; margin: 8px 0 6px")}><span style={css("flex: 30; min-width: 6px; background: #d99a2b")}></span><span style={css("flex: 1090; background: #9cc5ad")}></span></div>
<p style={css("font-size: 12px; color: #3d5446")}><strong style={css("color: #5c3a00")}>30 PO lines need your team</strong> · 1,090 routine</p>
</div>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064; padding: 4px 12px")}>THE 30, BY REASON</p>
{(queues).map((q, i_q) => (<React.Fragment key={i_q}>
<button type="button" onClick={q.pick} style={css(q.style)}><strong style={css("font-size: 24px; line-height: 1; min-width: 30px; color: #0c3f2a")}>{q.count}</strong><span style={css("flex: 1; display: flex; flex-direction: column; gap: 2px")}><span>{q.label}</span><span style={css("font-size: 12px; font-weight: 400; color: #5b7064")}>{q.hint}</span>{q.playing && (<><span style={css("display: block; height: 3px; background: #cfe3d6; border-radius: 2px; margin-top: 4px; overflow: hidden")}><span style={css("display: block; height: 100%; background: #13573b; animation: wbFill 6s linear forwards")}></span></span></>)}</span></button>
</React.Fragment>))}
<p style={css("font-size: 13px; color: #5b7064; padding: 12px 12px 0; border-top: 1px solid #e3ebe5; margin-top: 8px")}>Routine · 1,090<br /><span style={css("font-size: 12px")}>979 received in full and closed · 111 on track</span></p>
</nav>

<div style={css(panelStyle)}>
<div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 10px; background: #f1f6f2; border: 1px solid #e3ebe5")}>
<p style={css("font-size: 15px; color: #0c3f2a; font-weight: 600")}>{countLine} <span style={css("font-weight: 400; color: #5b7064; font-size: 13px")}>· pick one to open it</span></p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 6px")}>
{(rows).map((row, i_row) => (<React.Fragment key={i_row}>
<button type="button" onClick={row.pick} style={css(row.style)}><strong style={css("font-size: 13px")}>{row.name}</strong><span style={css("font-size: 12px; color: #5b7064")}>{row.fact}</span></button>
</React.Fragment>))}
</div>
</div>

<div style={css("display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; align-items: flex-start")}>
<div>
<p style={css("font-size: 13px; font-weight: 700; letter-spacing: .04em; color: #13573b")}>{c.step}</p>
<h2 style={css("font-size: 28px; color: #0c3f2a")}>{c.question}</h2>
<p style={css("font-size: 18px; font-weight: 600; color: #10241b")}>{c.title}</p>
<p style={css("font-size: 14px; color: #5b7064")}>{c.sub}</p>
</div>
<span style={css(c.tagStyle)}>{c.tag}</span>
</div>

<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px")}>
{(c.tiles).map((m, i_m) => (<React.Fragment key={i_m}>
<div style={css(m.box)}><p style={css(m.num)}>{m.v}</p><p style={css(m.lab)}>{m.l}</p></div>
</React.Fragment>))}
</div>

<div style={css("display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>HOW ACCORD GOT HERE</p>
<div style={css("display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 14px; font-weight: 600")}>
{(c.steps).map((step, i_step) => (<React.Fragment key={i_step}>
{step.notFirst && (<><span aria-hidden="true" style={css("color: #5b7064")}>→</span></>)}
<span style={css(step.style)}>{step.label}</span>
</React.Fragment>))}
</div>
</div>

{c.hasStores && (<>
<div style={css("display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>STORES AT OR BELOW REORDER POINT · 27 JUNE CLOSE · STOCK POSITION VS REORDER POINT</p>
<div style={css("display: flex; flex-wrap: wrap; gap: 8px")}>{(c.stores).map((st, i_st) => (<React.Fragment key={i_st}><span style={css("background: #f8ddd3; color: #6b2412; border-radius: 8px; padding: 6px 10px; font-size: 13px")}><strong>Store {st.id}</strong> · {st.text}</span></React.Fragment>))}</div>
</div>
</>)}

<div style={css("display: flex; flex-wrap: wrap; gap: 18px")}>
<div style={css("flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>EVIDENCE</p>
<div style={css("overflow-x: auto")}><table style={css("width: 100%; border-collapse: collapse; font-size: 13px")}>
<thead><tr style={css("text-align: left; color: #5b7064")}><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Record</th><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Value</th><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Source</th><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Received</th></tr></thead>
<tbody>
{(c.ev).map((e, i_e) => (<React.Fragment key={i_e}>
<tr><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5")}>{e.f}</td><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5")}>{e.v}</td><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5")}>{e.s}</td><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5; white-space: nowrap")}>{e.t}</td></tr>
</React.Fragment>))}
</tbody></table></div>
</div>
<div style={css("flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>RULES CHECKED</p>
<div style={css("display: flex; flex-direction: column; gap: 7px; font-size: 14px")}>
{(c.ruleList).map((r, i_r) => (<React.Fragment key={i_r}>
<p><span style={css(r.style)}>{r.status}</span> · {r.text}</p>
</React.Fragment>))}
</div>
</div>
</div>

<div style={css("background: #eef7f1; border: 1px solid #cfe3d6; border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #13573b")}>AI EXPLANATION</p>
<p style={css("font-size: 15px")}>{c.why}</p>
{c.hasAlso && (<><p style={css("font-size: 14px; color: #3d5446")}><strong>Also open on this line:</strong> {c.also}</p></>)}
</div>

<div style={css("border: 1px solid #13573b; border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #13573b")}>RECOMMENDED DECISION · {c.ownerCaps}</p>
<p style={css("font-size: 16px; font-weight: 600; color: #0c3f2a")}>{c.rec}</p>
</div>

<div style={css("display: flex; flex-direction: column; gap: 8px")}>
<label htmlFor="po-review-notes" style={css("font-size: 13px; font-weight: 600")}>Review notes</label>
<textarea id="po-review-notes" style={css("min-height: 60px; border: 1px solid #cfe3d6; border-radius: 8px; padding: 8px 10px; font: inherit; font-size: 14px")} placeholder="Why you chose this decision"></textarea>
<div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
<button type="button" style={css("background: #13573b; color: #fff; border: 0; border-radius: 8px; padding: 11px 18px; font: inherit; font-weight: 600; min-height: 44px")}>{c.b1}</button>
<button type="button" style={css("background: #fff; color: #10241b; border: 1px solid #b9d6c2; border-radius: 8px; padding: 11px 18px; font: inherit; min-height: 44px")}>{c.b2}</button>
<button type="button" style={css("background: #fff; color: #10241b; border: 1px solid #b9d6c2; border-radius: 8px; padding: 11px 18px; font: inherit; min-height: 44px")}>{c.b3}</button>
</div>
<p style={css("font-size: 12px; color: #5b7064")}>Your decision and notes are saved with the evidence and the rules checked. {c.follow}</p>
<p style={css("font-size: 12px; color: #5b7064")}>Source: release 20 serving run, 28 June. “Received” is when each record reached Accord, store time. Store stock positions: Stock &amp; Replenishment close, published 27 June 22:04.</p>
</div>
</div>
</div>
</div>
</section>

<ProofBar id="po" />

<section style={css("background: #0c3f2a; color: #fff; border-radius: 14px; padding: 26px 28px; display: flex; flex-direction: column; gap: 16px; margin-top: 18px")}><div style={css("display: flex; flex-direction: column; gap: 4px")}><h2 style={css("font-size: 24px")}>What the checks caught</h2><p style={css("font-size: 14px; color: #cfe3d6")}>Friday 28 June, the night shown in the workbench above</p></div><div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 18px 24px")}><div style={css("border-top: 2px solid #9fe3bd; padding-top: 10px; min-width: 0")}><p style={css("font-size: 34px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>1,090 of 1,120</p><p style={css("font-size: 15px; color: #cfe3d6")}>PO lines needed no one</p></div><div style={css("border-top: 2px solid #9fe3bd; padding-top: 10px; min-width: 0")}><p style={css("font-size: 34px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>910 units</p><p style={css("font-size: 15px; color: #cfe3d6")}>overdue on 13 late PO lines, with stores at or below reorder point; all 10 stores affected</p></div><div style={css("border-top: 2px solid #9fe3bd; padding-top: 10px; min-width: 0")}><p style={css("font-size: 34px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>104 units</p><p style={css("font-size: 15px; color: #cfe3d6")}>counted short at the DC on 4 PO lines, against the shipping notices; flagged to recount or claim</p></div><div style={css("border-top: 2px solid #9fe3bd; padding-top: 10px; min-width: 0")}><p style={css("font-size: 34px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>8 PO lines</p><p style={css("font-size: 15px; color: #cfe3d6")}>held before closing because the paperwork didn’t add up: 5 records disagree, 3 items match two products</p></div></div></section>

<section style={css("display: flex; flex-direction: column; gap: 22px; margin-top: 18px; background: #f3f5f2; border-radius: 20px; padding: 34px 30px")}>
<div style={css("display: flex; flex-direction: column; gap: 8px; max-width: 900px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .08em; color: #13573b")}>HOW WE BUILT THIS WORKBENCH</p>
<h2 style={css("font-size: 34px; line-height: 1.1; color: #0c3f2a")}>From five disconnected feeds to a decision you can check</h2>
<p style={css("font-size: 17px; color: #3d5446")}>What it took to build PO &amp; Shipment Exceptions on Accord, step by step. Nothing here ran until every step was reviewed and signed off.</p>
</div>
<div style={css("overflow-x: auto; padding: 18px 4px 6px")}>
<div style={css("min-width: 1040px; display: grid; grid-template-columns: 1fr 34px 1fr 34px 1fr 34px 1fr; align-items: stretch; gap: 0 6px")}>

<div style={css("position: relative; background: #fff; border: 1px solid #dfe9e2; border-radius: 16px; padding: 22px 18px 18px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 6px 18px rgba(12,63,42,.06)")}><span aria-hidden="true" style={css("position: absolute; top: -16px; left: -12px; width: 34px; height: 34px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; box-shadow: 0 2px 6px rgba(12,63,42,.12); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #13573b")}>1</span><h3 style={css("font-size: 18px; line-height: 1.2; color: #0c3f2a")}>Connect the sources</h3><p style={css("font-size: 13px; color: #5b7064")}>Five feeds, each certified</p>
<div style={css("display: flex; flex-direction: column; gap: 6px")}><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border-radius: 10px; padding: 8px 10px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #13573b; flex: none")}></span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; color: #10241b")}>Purchase orders &amp; store split</strong><span style={css("font-size: 11px; color: #5b7064")}>Supplier ERP · Databricks</span></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border-radius: 10px; padding: 8px 10px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #d08a00; flex: none")}></span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; color: #10241b")}>Confirmations &amp; shipping notices</strong><span style={css("font-size: 11px; color: #5b7064")}>Supplier EDI 855 / 856 · API</span></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border-radius: 10px; padding: 8px 10px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #3a7bd5; flex: none")}></span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; color: #10241b")}>Carrier updates</strong><span style={css("font-size: 11px; color: #5b7064")}>Carrier feed · API</span></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border-radius: 10px; padding: 8px 10px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #7a4fa8; flex: none")}></span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; color: #10241b")}>Distribution centre (DC) scans</strong><span style={css("font-size: 11px; color: #5b7064")}>Warehouse system · API</span></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border-radius: 10px; padding: 8px 10px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #b54a2a; flex: none")}></span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; color: #10241b")}>Store stock positions</strong><span style={css("font-size: 11px; color: #5b7064")}>Stock &amp; Replenishment · read-only</span></span></div></div>

</div>
<div aria-hidden="true" style={css("display: flex; align-items: center; justify-content: center; color: #13573b")}><svg width="34" height="12" viewBox="0 0 34 12"><path d="M1 6h26" stroke="#13573b" strokeWidth="2" strokeDasharray="4 4"></path><path d="m26 1 6 5-6 5" fill="none" stroke="#13573b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>

<div style={css("position: relative; background: #fff; border: 1px solid #dfe9e2; border-radius: 16px; padding: 22px 18px 18px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 6px 18px rgba(12,63,42,.06)")}><span aria-hidden="true" style={css("position: absolute; top: -16px; left: -12px; width: 34px; height: 34px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; box-shadow: 0 2px 6px rgba(12,63,42,.12); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #13573b")}>2</span><h3 style={css("font-size: 18px; line-height: 1.2; color: #0c3f2a")}>Give them one meaning</h3><p style={css("font-size: 13px; color: #5b7064")}>A shared business vocabulary (Ontology)</p><svg viewBox="0 0 240 150" role="img" aria-label="PO line linked to shipping notice, DC receipt, store and store stock position" style={css("width: 100%; height: auto")}>
<g stroke="#9cc5ad" strokeWidth="1.5" fill="none"><path d="M70 40 L120 22"></path><path d="M70 40 L120 75"></path><path d="M52 53 L39 115"></path><path d="M168 75 L196 112"></path><path d="M168 22 L196 40"></path><path d="M70 128 L88 128"></path></g>
<g fontFamily="system-ui, sans-serif" fontSize="10" textAnchor="middle">
<rect x="20" y="27" width="64" height="26" rx="13" fill="#13573b"></rect><text x="52" y="44" fill="#fff" fontWeight="700">PO line</text>
<rect x="112" y="9" width="72" height="26" rx="13" fill="#e6f3ea" stroke="#9cc5ad"></rect><text x="148" y="26" fill="#0c3f2a">Confirmation</text>
<rect x="112" y="62" width="72" height="26" rx="13" fill="#e6f3ea" stroke="#9cc5ad"></rect><text x="148" y="79" fill="#0c3f2a">Shipping notice</text>
<rect x="176" y="30" width="60" height="22" rx="11" fill="#e6f3ea" stroke="#9cc5ad"></rect><text x="206" y="45" fill="#0c3f2a">Carrier</text>
<rect x="168" y="100" width="64" height="26" rx="13" fill="#e6f3ea" stroke="#9cc5ad"></rect><text x="200" y="117" fill="#0c3f2a">DC receipt</text>
<rect x="8" y="115" width="62" height="26" rx="13" fill="#fdf0d6" stroke="#e8c77d"></rect><text x="39" y="132" fill="#5c3a00">Store split</text>
<rect x="88" y="115" width="74" height="26" rx="13" fill="#f8ddd3" stroke="#e3a48f"></rect><text x="125" y="132" fill="#6b2412">Store position</text>
</g>
</svg>
<div style={css("display: flex; flex-direction: column; gap: 6px")}><div style={css("background: #e6f3ea; border-radius: 10px; padding: 8px 12px; display: flex; align-items: center; gap: 12px")}><p style={css("font-size: 22px; font-weight: 700; line-height: 1.1; color: #0c3f2a; min-width: 34px")}>9</p><p style={css("font-size: 13px; color: #3d5446")}>things we track, like orders and shipments</p></div><div style={css("background: #e6f3ea; border-radius: 10px; padding: 8px 12px; display: flex; align-items: center; gap: 12px")}><p style={css("font-size: 22px; font-weight: 700; line-height: 1.1; color: #0c3f2a; min-width: 34px")}>44</p><p style={css("font-size: 13px; color: #3d5446")}>facts we know about them</p></div><div style={css("background: #e6f3ea; border-radius: 10px; padding: 8px 12px; display: flex; align-items: center; gap: 12px")}><p style={css("font-size: 22px; font-weight: 700; line-height: 1.1; color: #0c3f2a; min-width: 34px")}>15</p><p style={css("font-size: 13px; color: #3d5446")}>links that connect them</p></div></div>

</div>
<div aria-hidden="true" style={css("display: flex; align-items: center; justify-content: center; color: #13573b")}><svg width="34" height="12" viewBox="0 0 34 12"><path d="M1 6h26" stroke="#13573b" strokeWidth="2" strokeDasharray="4 4"></path><path d="m26 1 6 5-6 5" fill="none" stroke="#13573b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>

<div style={css("position: relative; background: #fff; border: 1px solid #dfe9e2; border-radius: 16px; padding: 22px 18px 18px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 6px 18px rgba(12,63,42,.06)")}><span aria-hidden="true" style={css("position: absolute; top: -16px; left: -12px; width: 34px; height: 34px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; box-shadow: 0 2px 6px rgba(12,63,42,.12); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #13573b")}>3</span><h3 style={css("font-size: 18px; line-height: 1.2; color: #0c3f2a")}>Draft rules and capture policies custom to each vendor, signed off by business SMEs</h3><p style={css("font-size: 13px; color: #5b7064")}>AI wrote the first draft of the decision ladder</p>
<div style={css("display: flex; flex-direction: column; gap: 4px")}><div style={css("display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 5px 8px; border-radius: 8px; background: #f6f8f6")}><span style={css("width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #5b7064; flex: none")}>1</span><span style={css("flex: 1; color: #10241b")}>Cancelled → close</span><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #9cc5ad")} title="No one"></span></div><div style={css("display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 5px 8px; border-radius: 8px; background: #f6f8f6")}><span style={css("width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #5b7064; flex: none")}>2</span><span style={css("flex: 1; color: #10241b")}>Item matches two products</span><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #7a4fa8")} title="Master Data"></span></div><div style={css("display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 5px 8px; border-radius: 8px; background: #f6f8f6")}><span style={css("width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #5b7064; flex: none")}>3</span><span style={css("flex: 1; color: #10241b")}>Records disagree</span><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #d08a00")} title="Buyer"></span></div><div style={css("display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 5px 8px; border-radius: 8px; background: #f6f8f6")}><span style={css("width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #5b7064; flex: none")}>4</span><span style={css("flex: 1; color: #10241b")}>Counted short at the DC</span><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #3a7bd5")} title="DC Operations"></span></div><div style={css("display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 5px 8px; border-radius: 8px; background: #f8ddd3")}><span style={css("width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #5b7064; flex: none")}>6</span><span style={css("flex: 1; color: #10241b")}>Late and a store is low</span><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #b54a2a")} title="Replenishment Lead"></span></div><p style={css("font-size: 11px; color: #5b7064; padding-left: 4px")}>… 11 rules in all, first match decides</p></div>
<div style={css("display: flex; align-items: center; gap: 8px; background: #e6f3ea; border-radius: 10px; padding: 8px 10px; font-size: 12px; color: #0c3f2a")}><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="m3 7.5 2.5 2.5L11 4.5" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round"></path></svg>4 corrections reviewed and approved by our team</div>

</div>
<div aria-hidden="true" style={css("display: flex; align-items: center; justify-content: center; color: #13573b")}><svg width="34" height="12" viewBox="0 0 34 12"><path d="M1 6h26" stroke="#13573b" strokeWidth="2" strokeDasharray="4 4"></path><path d="m26 1 6 5-6 5" fill="none" stroke="#13573b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></div>

<div style={css("position: relative; background: #fff; border: 1px solid #dfe9e2; border-radius: 16px; padding: 22px 18px 18px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 6px 18px rgba(12,63,42,.06)")}><span aria-hidden="true" style={css("position: absolute; top: -16px; left: -12px; width: 34px; height: 34px; border-radius: 50%; background: #fff; border: 1px solid #cfe3d6; box-shadow: 0 2px 6px rgba(12,63,42,.12); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #13573b")}>4</span><h3 style={css("font-size: 18px; line-height: 1.2; color: #0c3f2a")}>Run pipelines in real time or batch</h3><div style={css("display: flex; gap: 6px")}><span style={css("background: #13573b; color: #fff; border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 600")}>Real time</span><span style={css("background: #e6f3ea; color: #0c3f2a; border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 600")}>Batch</span></div><div style={css("display: flex; flex-direction: column")}><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border: 1px solid #cfe3d6; border-radius: 12px; padding: 9px 12px; color: #10241b")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #13573b; border: 1px solid #cfe3d6; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none")}>1</span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; line-height: 1.25")}>Raw data</strong><span style={css("font-size: 11px; color: #5b7064")}>From every connected feed</span></span></div><div aria-hidden="true" style={css("position: relative; height: 16px; margin-left: 22px; width: 2px; background: #cfe3d6; overflow: hidden")}><span style={css("position: absolute; left: -2px; width: 6px; height: 6px; border-radius: 50%; background: #13573b; animation: poFlow 1.6s linear infinite; animation-delay: 0.00s")}></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border: 1px solid #cfe3d6; border-radius: 12px; padding: 9px 12px; color: #10241b")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #13573b; border: 1px solid #cfe3d6; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none")}>2</span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; line-height: 1.25")}>Project it to a shared vocabulary</strong><span style={css("font-size: 11px; color: #5b7064")}>Ontology: one meaning for every system</span></span></div><div aria-hidden="true" style={css("position: relative; height: 16px; margin-left: 22px; width: 2px; background: #cfe3d6; overflow: hidden")}><span style={css("position: absolute; left: -2px; width: 6px; height: 6px; border-radius: 50%; background: #13573b; animation: poFlow 1.6s linear infinite; animation-delay: 0.25s")}></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border: 1px solid #cfe3d6; border-radius: 12px; padding: 9px 12px; color: #10241b")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #13573b; border: 1px solid #cfe3d6; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none")}>3</span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; line-height: 1.25")}>Gather the evidence</strong><span style={css("font-size: 11px; color: #5b7064")}>Every record behind the line, with its times</span></span></div><div aria-hidden="true" style={css("position: relative; height: 16px; margin-left: 22px; width: 2px; background: #cfe3d6; overflow: hidden")}><span style={css("position: absolute; left: -2px; width: 6px; height: 6px; border-radius: 50%; background: #13573b; animation: poFlow 1.6s linear infinite; animation-delay: 0.50s")}></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #f6f8f6; border: 1px solid #cfe3d6; border-radius: 12px; padding: 9px 12px; color: #10241b")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #13573b; border: 1px solid #cfe3d6; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none")}>4</span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; line-height: 1.25")}>Validate against policies and rules</strong><span style={css("font-size: 11px; color: #5b7064")}>Your signed-off decision ladder</span></span></div><div aria-hidden="true" style={css("position: relative; height: 16px; margin-left: 22px; width: 2px; background: #cfe3d6; overflow: hidden")}><span style={css("position: absolute; left: -2px; width: 6px; height: 6px; border-radius: 50%; background: #13573b; animation: poFlow 1.6s linear infinite; animation-delay: 0.75s")}></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #fdf0d6; border: 1px solid #e8c77d; border-radius: 12px; padding: 9px 12px; color: #5c3a00")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #13573b; border: 1px solid #cfe3d6; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none")}>5</span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; line-height: 1.25")}>Check boundary conditions</strong><span style={css("font-size: 11px; color: #5b7064")}>Tolerances, cutoffs, missing data</span></span></div><div aria-hidden="true" style={css("position: relative; height: 16px; margin-left: 22px; width: 2px; background: #cfe3d6; overflow: hidden")}><span style={css("position: absolute; left: -2px; width: 6px; height: 6px; border-radius: 50%; background: #13573b; animation: poFlow 1.6s linear infinite; animation-delay: 1.00s")}></span></div><div style={css("display: flex; align-items: center; gap: 10px; background: #13573b; border: 1px solid #13573b; border-radius: 12px; padding: 9px 12px; color: #ffffff")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #13573b; border: 1px solid #cfe3d6; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none")}>6</span><span style={css("display: flex; flex-direction: column")}><strong style={css("font-size: 13px; line-height: 1.25")}>Recommended decision</strong><span style={css("font-size: 11px; color: #d4eedc")}>With an AI explanation, sent to the right team</span></span></div></div>
</div>

</div>
</div>
</section>



<section style={css("display: flex; flex-direction: column; gap: 18px; margin-top: 18px")}><div style={css("display: flex; flex-direction: column; gap: 8px; max-width: 900px")}><h2 style={css("font-size: 30px; line-height: 1.15; color: #0c3f2a")}>One Late PO, Four Teams, One Decision</h2><p style={css("font-size: 16px; color: #3d5446")}>In most retailers, a late or short PO line is handled by four teams, each in its own system, passing answers on by email and spreadsheet. By the time the last team acts, the first answer has often changed.</p></div><div style={css("display: flex; flex-wrap: wrap; gap: 12px")}><div style={css("flex: 1 1 300px; background: #f6f4ef; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5c3a00")}>TODAY</p><p style={css("font-size: 15px; color: #3d5446")}>Four teams, four systems, four versions of the truth. Each sees only its slice, and decisions are made in the wrong order.</p></div><div style={css("flex: 1 1 300px; background: #0c3f2a; border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #9fe3bd")}>WITH ACCORD</p><p style={css("font-size: 15px; color: #e6f3ea")}>One shared case: the same PO line, the same evidence, the same timeline. Each team’s decision is recorded on the case, and the next team builds on it.</p></div></div><div style={css("overflow-x: auto; padding-bottom: 4px")}><div style={css("min-width: 1040px; display: grid; grid-template-columns: 1fr 30px 1fr 30px 1fr 30px 1fr; align-items: stretch; gap: 0 6px")}><div style={css("background: #fff; border: 1px solid #dfe9e2; border-top: 4px solid #7a4fa8; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 10px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>STEP 1</p><h3 style={css("font-size: 19px; color: #0c3f2a")}>Master Data</h3><p style={css("font-size: 13px; color: #5b7064")}><strong style={css("color: #3d5446")}>Today:</strong> the item master, maintained on its own.</p><p style={css("font-size: 16px; font-weight: 600; color: #10241b")}>“Which product is this?”</p><p style={css("margin-top: auto; font-size: 13px; color: #0c3f2a; background: #e6f3ea; border-radius: 8px; padding: 8px 10px")}><strong style={css("display: block; font-size: 11px; letter-spacing: .06em; color: #13573b")}>IN ACCORD</strong>The product is recorded on the shared case, so the units are counted against the right item.</p></div><div aria-hidden="true" style={css("display: flex; align-items: center; justify-content: center")}><svg width="30" height="12" viewBox="0 0 30 12"><path d="M1 6h22" stroke="#13573b" strokeWidth="2" strokeDasharray="4 4"></path><path d="m22 1 6 5-6 5" fill="none" stroke="#13573b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></div><div style={css("background: #fff; border: 1px solid #dfe9e2; border-top: 4px solid #3a7bd5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 10px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>STEP 2</p><h3 style={css("font-size: 19px; color: #0c3f2a")}>DC Operations</h3><p style={css("font-size: 13px; color: #5b7064")}><strong style={css("color: #3d5446")}>Today:</strong> warehouse scans and receiving screens.</p><p style={css("font-size: 16px; font-weight: 600; color: #10241b")}>“How many units actually arrived?”</p><p style={css("margin-top: auto; font-size: 13px; color: #0c3f2a; background: #e6f3ea; border-radius: 8px; padding: 8px 10px")}><strong style={css("display: block; font-size: 11px; letter-spacing: .06em; color: #13573b")}>IN ACCORD</strong>The count is recorded, so every team sees what the supplier still owes.</p></div><div aria-hidden="true" style={css("display: flex; align-items: center; justify-content: center")}><svg width="30" height="12" viewBox="0 0 30 12"><path d="M1 6h22" stroke="#13573b" strokeWidth="2" strokeDasharray="4 4"></path><path d="m22 1 6 5-6 5" fill="none" stroke="#13573b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></div><div style={css("background: #fff; border: 1px solid #dfe9e2; border-top: 4px solid #d08a00; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 10px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>STEP 3</p><h3 style={css("font-size: 19px; color: #0c3f2a")}>Buyer</h3><p style={css("font-size: 13px; color: #5b7064")}><strong style={css("color: #3d5446")}>Today:</strong> supplier emails, portals and EDI messages.</p><p style={css("font-size: 16px; font-weight: 600; color: #10241b")}>“What is the supplier still sending, and when?”</p><p style={css("margin-top: auto; font-size: 13px; color: #0c3f2a; background: #e6f3ea; border-radius: 8px; padding: 8px 10px")}><strong style={css("display: block; font-size: 11px; letter-spacing: .06em; color: #13573b")}>IN ACCORD</strong>The new date is recorded, and store risk is rechecked against it.</p></div><div aria-hidden="true" style={css("display: flex; align-items: center; justify-content: center")}><svg width="30" height="12" viewBox="0 0 30 12"><path d="M1 6h22" stroke="#13573b" strokeWidth="2" strokeDasharray="4 4"></path><path d="m22 1 6 5-6 5" fill="none" stroke="#13573b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg></div><div style={css("background: #fff; border: 1px solid #dfe9e2; border-top: 4px solid #b54a2a; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 10px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>STEP 4</p><h3 style={css("font-size: 19px; color: #0c3f2a")}>Replenishment Lead</h3><p style={css("font-size: 13px; color: #5b7064")}><strong style={css("color: #3d5446")}>Today:</strong> store stock reports and replenishment plans.</p><p style={css("font-size: 16px; font-weight: 600; color: #10241b")}>“Can the stores wait, or do we cover them?”</p><p style={css("margin-top: auto; font-size: 13px; color: #0c3f2a; background: #e6f3ea; border-radius: 8px; padding: 8px 10px")}><strong style={css("display: block; font-size: 11px; letter-spacing: .06em; color: #13573b")}>IN ACCORD</strong>The cover decision is made with every earlier answer and its evidence in view.</p></div></div></div><p style={css("font-size: 14px; color: #3d5446")}>Accord puts the questions in this order, so no team decides on an answer that is about to change. In the workbench above, each case shows the team it is waiting on and what the other teams still have open.</p></section>

<section style={css("display: flex; flex-direction: column; gap: 4px; margin-top: 18px")}>
<h2 style={css("font-size: 26px; color: #0c3f2a; margin-bottom: 8px")}>Questions buyers ask</h2>
<details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Does it replace our ERP or EDI?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>No. Your ERP, EDI and carrier feeds keep running. Accord reads from them, checks each open line and sends the exceptions to your teams.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>What data do you need?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Open POs and their store allocations from your ERP, supplier confirmations (EDI 855), shipment notices (EDI 856), carrier status, DC receipts, and your published store stock positions.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Why are only late lines escalated?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Escalation is for lines that will leave a store short. An early or conflicting line needs action, but from the Buyer or DC Ops, not the Replenishment Lead.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>What if a store’s stock position isn’t available?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>The Buyer keeps the case, marked “store exposure unknown”, so it is never silently treated as safe.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Does it use the Stock &amp; Replenishment data?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>It reads the store positions Stock &amp; Replenishment publishes, read-only. It never adds to them or changes those decisions.</p></details>
</section>

<section id="po-demo" style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; background: #f6f4ef; border-radius: 14px; padding: 24px 28px; margin-top: 18px")}>
<div style={css("display: flex; flex-direction: column; gap: 4px")}>
<h2 style={css("font-size: 24px; color: #0c3f2a")}>See which late lines would empty your shelves.</h2>
<p style={css("font-size: 16px; color: #3d5446")}>Bring a few weeks of PO, shipment and receipt data. We’ll show you what Accord would have caught.</p>
</div>
<button type="button" data-request-demo style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; border: 0; cursor: pointer; font-family: inherit")}>Request a demo</button>
</section>


    </div>
  );
}
