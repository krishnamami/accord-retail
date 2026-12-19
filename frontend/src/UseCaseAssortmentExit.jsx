import React, { useEffect, useRef, useState } from "react";
import "./use-case-assortment.css";
import { AE } from "./use-case-assortment-data.js";
import ProofBar, { BasisChip } from "./ProofBar.jsx";

// Assortment Exit Review use case page (Merchandise & Supply Planning). Same layout language as the Forecast Change
// page; every case and figure comes from use-case-assortment-data.js, generated from the verified WB06 serving data.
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
      if (!prop) continue;
      style[prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase())] = part.slice(at + 1).trim();
    }
    styleCache.set(text, style);
  }
  return style;
}

const TOUR_MS = 6000;
const Q = [
  { key: "exit", line: "products to exit, each with a plan for the four teams it touches", hint: "Category Manager decides", label: "Exit, with a plan", question: "Approve the exit and the plan?", tag: "Exit + plan", tagStyle: "background: #f8ddd3; color: #6b2412" },
  { key: "fix", line: "products that look slow only because they were off the shelf", hint: "Replenishment Lead fixes stock first", label: "Missing, not unwanted", question: "Fix availability before judging it?", tag: "Fix stock", tagStyle: "background: #fbe6bd; color: #5c3a00" },
  { key: "watch", line: "products slow over 8 weeks but not in both months", hint: "Kept, reviewed next month", label: "One weak month", question: "Keep it another month?", tag: "Re-review", tagStyle: "background: #d9efdf; color: #13573b" },
  { key: "noplan", line: "slow products the other workbenches don’t track yet", hint: "Category Manager decides", label: "Exit, no plan yet", question: "Exit without a plan?", tag: "Exit", tagStyle: "background: #e3e9ef; color: #23394a" },
];
const ROUTINE = [
  { key: "keep", label: "Sell well enough in their category" },
  { key: "peers", label: "Too few products in the category to compare" },
];
const ORDER = Q.map((q) => q.key);
const card = "background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px";
const th = "padding: 6px 8px; border-bottom: 1px solid #cfe3d6";
const td = "padding: 6px 8px; border-bottom: 1px solid #e3ebe5";
const label = "font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064";
const pctOf = (x) => Math.round(x * 1000) / 10 + "%";

export function ShelfVisual() {
  const c = AE.cases.find((x) => x.q === "fix");
  const max = Math.max(...c.weeks.map((w) => w.sold), 1);
  return (
    <svg viewBox="0 0 380 300" style={css("width: 100%; height: 100%; display: block")} role="img" aria-label={`Eight weeks of sales for product ${c.product} in store ${c.store}: low sales line up with the weeks it was off the shelf`}>
      <rect width="380" height="300" fill="#0f1d27" />
      <g fontFamily="system-ui, sans-serif" fill="#fff">
        <text x="24" y="34" fontSize="13" fontWeight="700">Store {c.store} · product {c.product} · last 8 weeks</text>
        <text x="24" y="52" fontSize="11" fill="#b9c8d1">Per day it ranks {c.ranks.per_day} percentile in its category.</text>
        <text x="30" y="66" fontSize="9" fill="#9cc9f5">Units sold each week</text>
        {c.weeks.map((w, i) => {
          const x = 30 + i * 42, h = 84 * w.sold / max, empty = 1 - w.in_stock;
          return (
            <g key={w.week}>
              <rect x={x} y={84} width="28" height="84" rx="3" fill="#15293a" />
              {h > 0 && <rect x={x} y={168 - h} width="28" height={h} rx="3" fill="#9cc9f5" />}
              <text x={x + 14} y={168 - h - 4} fontSize="9" fill="#e6eef2" textAnchor="middle">{w.sold ? w.sold.toFixed(1) : "0"}</text>
              <text x={x + 14} y="181" fontSize="9" fill="#b9c8d1" textAnchor="middle">{w.week}</text>
              <rect x={x} y={200} width="28" height="18" rx="3" fill="#f0b866" fillOpacity={0.12 + 0.88 * empty} />
              <text x={x + 14} y="212.5" fontSize="9" fontWeight="700" textAnchor="middle" fill={empty > 0.5 ? "#2b1a05" : "#f6e7cc"}>{Math.round(empty * 100)}%</text>
            </g>
          );
        })}
        <text x="30" y="195" fontSize="9" fill="#f0b866">Share of trading hours with an empty shelf</text>
        <text x="24" y="250" fontSize="13" fontWeight="700" fill="#f0b866">Per hour it was on the shelf: {c.ranks.per_hour} percentile.</text>
        <text x="24" y="270" fontSize="11" fill="#b9c8d1">Real FreshRetailNet sales · review {AE.review}</text>
      </g>
    </svg>
  );
}

export default function UseCaseAssortmentExit() {
  const [st, setSt] = useState({ picked: "exit", sel: 0, auto: true, full: false, flip: false });
  const set = (patch) => setSt((prev) => ({ ...prev, ...patch }));
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const windowRef = useRef(null);
  const [tick, setTick] = useState(0);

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
  useEffect(() => {
    if (!tick) return;
    setSt((prev) => prev.auto ? { ...prev, picked: ORDER[(ORDER.indexOf(prev.picked) + 1) % ORDER.length], sel: 0, flip: !prev.flip } : prev);
  }, [tick]);

  const counts = AE.counts;
  const team = Q.reduce((n, q) => n + (counts[q.key] || 0), 0);
  const routine = AE.total - team;
  const picked = Q.find((q) => q.key === st.picked) || Q[0];
  const list = AE.cases.filter((c) => c.q === picked.key);
  const sel = Math.min(st.sel, list.length - 1);
  const it = list[sel];
  const qi = Q.indexOf(picked);
  const pick = (patch) => set({ ...patch, auto: false, flip: !st.flip });
  const shadow = "box-shadow: 0 30px 70px rgba(12, 63, 42, .22), 0 6px 16px rgba(0, 0, 0, .08); background: #fff; border: 1px solid #cfe3d6; border-radius: 14px; overflow: hidden; ";
  const win = st.full ? shadow + "position: fixed; inset: 24px; z-index: 41; overflow: auto" : shadow;
  const ruleStyle = { Pass: "color: #13573b; font-weight: 700", Fired: "color: #9a5b00; font-weight: 700", Held: "color: #5b7064; font-weight: 700" };
  const bt = AE.backtest;
  const recLabel = "RECOMMENDED DECISION · " + (picked.key === "fix" ? "REPLENISHMENT LEAD" : picked.key === "watch" ? "NO ACTION NEEDED" : "CATEGORY MANAGER");

  return (
    <div className="ucs ucae">
      <nav aria-label="Breadcrumb" style={css("font-size: 13px; color: #5b7064; display: flex; gap: 8px; flex-wrap: wrap")}><a href="#ar-cases" style={css("color: #5b7064; text-decoration: none")}>Use Cases</a><span aria-hidden="true">›</span><a href="#ar-cases-forecast" style={css("color: #5b7064; text-decoration: none")}>Merchandise &amp; Supply Planning</a><span aria-hidden="true">›</span><span aria-current="page" style={css("color: #10241b; font-weight: 600")}>Assortment Exit Review</span></nav>

      <section style={css("display: flex; flex-wrap: wrap; background: #f6f4ef; border-radius: 16px; overflow: hidden")}>
        <div style={css("flex: 1 1 420px; padding: 36px 40px; display: flex; flex-direction: column; justify-content: center; gap: 16px")}>
          <span style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}><span style={css("background: #d9efdf; color: #13573b; font-size: 12px; font-weight: 700; letter-spacing: .06em; border-radius: 999px; padding: 6px 14px")}>ASSORTMENT EXIT REVIEW</span><span style={css("background: #fbe6bd; color: #5c3a00; font-size: 12px; font-weight: 700; letter-spacing: .06em; border-radius: 999px; padding: 6px 14px")}>PREVIEW</span></span>
          <h1 style={css("font-size: 44px; line-height: 1.06; letter-spacing: -.02em; color: #0c3f2a; text-wrap: balance")}>Slow Seller, or Empty Shelf?<br />Know Before You Cut It.</h1>
          <p style={css("font-size: 19px; line-height: 1.45; color: #10241b; max-width: 620px")}>Every month the Category Manager trims the range. A product can look slow because customers don’t want it, or because it wasn’t there to buy. Accord tells the two apart from hourly shelf data, and when an exit is right, shows what it sets in motion for Replenishment, the Buyer, Pricing and the Demand Planner.</p>
          <div style={css("display: flex; flex-wrap: wrap; gap: 8px")}>
            {[["Per hour", "Rank on the shelf", "Sales per hour the product was actually in stock, against its own category in the same store."], ["Twice", "Slow in both months", "Bottom quarter in both 4-week halves, so one bad month doesn’t drop a product."], ["Plan", "Show what an exit touches", "Open orders, stock to clear, reorders to stop and deliveries to re-split, from the teams that own them."]].map(([h, t, d]) => (
              <div key={t} style={css("flex: 1 1 160px; background: #fff; border: 1px solid #e3ddd0; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px")}><span style={css("display: flex; align-items: center; gap: 8px")}><span style={css("background: #13573b; color: #fff; font-size: 12px; font-weight: 700; border-radius: 6px; padding: 2px 7px; flex: none")}>{h}</span><strong style={css("font-size: 14px; color: #0c3f2a")}>{t}</strong></span><span style={css("font-size: 13px; color: #3d5446")}>{d}</span></div>
            ))}
          </div>
          <div style={css("display: flex; gap: 16px; flex-wrap: wrap; align-items: center")}>
            <button type="button" data-request-demo style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; font-weight: 600; font-size: 16px; border: 0; cursor: pointer; font-family: inherit")}>Request a demo</button>
            <a href="/docs/how-we-test#assortment" style={css("color: #13573b; font-weight: 600; font-size: 15px")}>How we test these numbers →</a>
          </div>
        </div>
        <div style={css("flex: 1 1 380px; min-width: 0; min-height: 420px; position: relative; overflow: hidden; background: #0f1d27")}><ShelfVisual /></div>
      </section>

      <section style={css("display: flex; flex-direction: column; gap: 18px; margin-top: 8px")}>
        <div style={css("display: flex; flex-direction: column; gap: 8px; max-width: 900px")}><h2 style={css("font-size: 30px; line-height: 1.15; color: #0c3f2a")}>One Decision. Four Teams Have to Act on It.</h2><p style={css("font-size: 16px; color: #3d5446")}>Dropping a product from a store is a merchandising call, but the work lands elsewhere. Accord builds the exit plan from the records each team already publishes, and changes none of them.</p></div>
        <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px")}>
          <div style={css(card)}><p style={css(label)}>STOCK &amp; REPLENISHMENT</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Stop reordering</h3><p style={css("font-size: 14px; color: #3d5446")}>The store’s last published stock position and what Replenishment decided for it. If it is still proposing a reorder, the Category Manager sees the conflict first.</p></div>
          <div style={css(card)}><p style={css(label)}>PO &amp; SHIPMENT EXCEPTIONS</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Cancel or re-peg open lines</h3><p style={css("font-size: 14px; color: #3d5446")}>Supplier lines still open with units pegged to this store, so the Buyer can cancel them or move the units elsewhere.</p></div>
          <div style={css(card)}><p style={css(label)}>PRICING &amp; PROMOTIONS</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Clear what’s left</h3><p style={css("font-size: 14px; color: #3d5446")}>Batches on hand and their best-before dates, converted to the same units, so markdowns can clear the shelf before it expires.</p></div>
          <div style={css(card)}><p style={css(label)}>DEMAND PLANNING</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Take it out of delivery splits</h3><p style={css("font-size: 14px; color: #3d5446")}>The store’s forecast for the coming days, so the Demand Planner stops sending it a share of tomorrow’s deliveries.</p></div>
        </div>
      </section>

      <section style={css("display: flex; flex-direction: column; gap: 10px; margin-top: 8px")}>
        <div style={css("display: flex; flex-direction: column; gap: 6px; max-width: 900px")}><h2 style={css("font-size: 26px; color: #0c3f2a")}>Inside the workbench</h2>
          <p style={css("font-size: 15px; color: #3d5446")}>The release {AE.release} review on {AE.review} store time, over every product the {AE.stores} pilot stores carry, using only data that had arrived by then. Sales and shelf hours are real; orders, stock positions and forecasts are simulated. Pick a reason, then a product, to see why it landed there.</p></div>
        {st.full && <div onClick={() => set({ full: false })} style={css("position: fixed; inset: 0; background: rgba(12, 32, 24, .6); z-index: 40")}></div>}
        <div ref={windowRef} onMouseEnter={() => { hoverRef.current = true; }} onMouseLeave={() => { hoverRef.current = false; }} style={css(win)}>
          <div style={css("background: #11281f; padding: 14px 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px")}>
            <span style={css("font-weight: 700; font-size: 18px; color: #d4eedc")}>Accord · Assortment Exit Review</span>
            <span style={css("display: flex; align-items: center; gap: 14px; font-size: 13px; color: #b9d6c2")}>
              <span style={css("display: inline-flex; align-items: center; gap: 6px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #f0b866")}></span>Monthly review {AE.review} · simulated preview</span>
              <button type="button" onClick={() => set({ auto: !st.auto })} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{st.auto ? "❚❚ Pause tour" : "▶ Play tour"}</button>
              <button type="button" onClick={() => set({ full: !st.full })} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{st.full ? "Close ✕" : "Full screen ↗"}</button>
            </span>
          </div>
          <div style={css("display: flex; flex-wrap: wrap; background: #fbfaf7")}>
            <nav aria-label="Workbench queues" style={css("flex: 1 1 230px; max-width: 290px; border-right: 1px solid #e3ebe5; padding: 14px 12px; display: flex; flex-direction: column; gap: 4px; font-size: 14px")}>
              <div style={css("padding: 4px 12px 10px; border-bottom: 1px solid #e3ebe5; margin-bottom: 6px")}>
                <p style={css("font-size: 13px; color: #5b7064")}>This month Accord checked</p>
                <p style={css("font-size: 20px; font-weight: 700; color: #0c3f2a")}>{AE.total.toLocaleString("en-US")} products in {AE.stores} stores</p>
                <div style={css("display: flex; height: 8px; border-radius: 4px; overflow: hidden; margin: 8px 0 6px")}><span style={css(`flex: ${(counts.exit || 0) + (counts.noplan || 0)}; background: #c9573a`)}></span><span style={css(`flex: ${counts.fix || 0}; min-width: 4px; background: #d99a2b`)}></span><span style={css(`flex: ${counts.watch || 0}; background: #2f8a5f`)}></span><span style={css(`flex: ${routine}; background: #cfe3d6`)}></span></div>
                <p style={css("font-size: 12px; color: #3d5446")}><strong style={css("color: #6b2412")}>{(counts.exit || 0) + (counts.noplan || 0)} to exit</strong> · <strong style={css("color: #5c3a00")}>{counts.fix} to restock</strong> · {routine.toLocaleString("en-US")} kept</p>
              </div>
              <p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064; padding: 4px 12px")}>THE {team} SLOW SELLERS, BY REASON</p>
              {Q.map((q) => {
                const on = q.key === picked.key;
                return (
                  <button key={q.key} type="button" onClick={() => pick({ picked: q.key, sel: 0 })} style={css("display: flex; align-items: center; gap: 12px; text-align: left; width: 100%; border-radius: 8px; padding: 10px 12px; min-height: 44px; font: inherit; font-size: 14px; cursor: pointer; " + (on ? "background: #d4eedc; border: 0; border-left: 3px solid #13573b; color: #0c3f2a; font-weight: 600" : "background: transparent; border: 0; border-left: 3px solid transparent; color: #10241b"))}>
                    <strong style={css("font-size: 24px; line-height: 1; min-width: 38px; color: #0c3f2a")}>{counts[q.key] || 0}</strong>
                    <span style={css("flex: 1; display: flex; flex-direction: column; gap: 2px")}><span>{q.label}</span><span style={css("font-size: 12px; font-weight: 400; color: #5b7064")}>{q.hint}</span>
                      {on && st.auto && <span style={css("display: block; height: 3px; background: #cfe3d6; border-radius: 2px; margin-top: 4px; overflow: hidden")}><span key={tick} style={css("display: block; height: 100%; background: #13573b; animation: wbFill 6s linear forwards")}></span></span>}
                    </span>
                  </button>
                );
              })}
              <p style={css("font-size: 13px; color: #5b7064; padding: 12px 12px 0; border-top: 1px solid #e3ebe5; margin-top: 8px")}>Kept · {routine.toLocaleString("en-US")}<br /><span style={css("font-size: 12px")}>{ROUTINE.map((x) => `${(counts[x.key] || 0).toLocaleString("en-US")} ${x.label.toLowerCase()}`).join(" · ")}</span></p>
            </nav>

            <div key={st.picked + st.sel} style={css("flex: 999 1 460px; min-width: 0; padding: 22px 26px; display: flex; flex-direction: column; gap: 20px; animation: " + (st.flip ? "wbInA" : "wbInB") + " .45s ease-out")}>
              <div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 10px; background: #f1f6f2; border: 1px solid #e3ebe5")}>
                <p style={css("font-size: 15px; color: #0c3f2a; font-weight: 600")}>{counts[picked.key]} {picked.line} <span style={css("font-weight: 400; color: #5b7064; font-size: 13px")}>· {list.length < counts[picked.key] ? `showing ${list.length} of them; pick one to open it` : "pick one to open it"}</span></p>
                <div style={css("display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 6px")}>
                  {list.map((x, i) => (
                    <button key={x.key} type="button" onClick={() => pick({ sel: i })} style={css("display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 8px 10px; border-radius: 8px; font: inherit; text-align: left; cursor: pointer; min-height: 44px; " + (i === sel ? "background: #d4eedc; border: 1px solid #13573b; color: #0c3f2a" : "background: #fff; border: 1px solid #e3ebe5; color: #10241b"))}><strong style={css("font-size: 13px")}>{x.name}{x.conflict && <span style={css("color: #9a2b12")}> · conflict</span>}</strong><span style={css("font-size: 12px; color: #5b7064")}>{x.fact}</span></button>
                  ))}
                </div>
              </div>

              <div style={css("display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; align-items: flex-start")}>
                <div>
                  <p style={css("font-size: 13px; font-weight: 700; letter-spacing: .04em; color: #13573b")}>Reason {qi + 1} of {Q.length} · {picked.label} · {counts[picked.key]} of {AE.total.toLocaleString("en-US")}</p>
                  <h2 style={css("font-size: 28px; color: #0c3f2a")}>{picked.question}</h2>
                  <p style={css("font-size: 18px; font-weight: 600; color: #10241b")}>{it.title}</p>
                  <p style={css("font-size: 14px; color: #5b7064")}>{it.head}</p>
                </div>
                <span style={css(picked.tagStyle + "; border-radius: 8px; padding: 9px 16px; font-weight: 600; font-size: 15px; white-space: nowrap")}>{picked.tag}</span>
              </div>

              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px")}>
                {it.metrics.map((m) => (
                  <div key={m.l} style={css(m.w ? "background: #fdf0d6; border-radius: 10px; padding: 12px; text-align: center" : "background: #e6f3ea; border-radius: 10px; padding: 12px; text-align: center")}><p style={css("font-size: 24px; font-weight: 700; line-height: 1.15; color: " + (m.w ? "#5c3a00" : "#0c3f2a"))}>{m.v}</p><p style={css("font-size: 13px; color: " + (m.w ? "#5c4510" : "#3d5446"))}>{m.l}</p></div>
                ))}
              </div>

              <div style={css("background: #eef7f1; border: 1px solid #cfe3d6; border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px")}>
                <p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #13573b")}>WHY</p>
                <p style={css("font-size: 15px")}>{it.why}</p>
              </div>

              {it.plan.length > 0 && (
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <p style={css(label)}>EXIT PLAN · WHAT AN APPROVED EXIT SETS IN MOTION</p>
                  <div style={css("overflow-x: auto")}><table style={css("width: 100%; border-collapse: collapse; font-size: 13px")}>
                    <thead><tr style={css("text-align: left; color: #5b7064")}><th style={css(th)}>Team</th><th style={css(th)}>Action</th><th style={css(th)}>From their records</th></tr></thead>
                    <tbody>{it.plan.map((p) => (
                      <tr key={p.team}><td style={css(td + "; font-weight: 600; white-space: nowrap")}>{p.team}</td><td style={css(td)}>{p.action}</td><td style={css(td + (p.gap ? "; color: #9a2b12" : ""))}>{p.gap || p.detail}</td></tr>
                    ))}</tbody>
                  </table></div>
                  <p style={css("font-size: 12px; color: #5b7064")}>Nothing here changes until the Category Manager approves; then each team gets its part with the record it came from. Units are the store’s selling units throughout.</p>
                </div>
              )}

              <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                <p style={css(label)}>LAST 8 WEEKS IN THIS STORE</p>
                <div style={css("overflow-x: auto")}><table style={css("width: 100%; border-collapse: collapse; font-size: 13px")}>
                  <thead><tr style={css("text-align: left; color: #5b7064")}><th style={css(th)}>Week from</th>{it.weeks.map((w) => <th key={w.week} style={css(th)}>{w.week}</th>)}</tr></thead>
                  <tbody>
                    <tr><td style={css(td + "; font-weight: 600")}>Units sold</td>{it.weeks.map((w) => <td key={w.week} style={css(td)}>{w.sold}</td>)}</tr>
                    <tr><td style={css(td + "; font-weight: 600")}>On the shelf</td>{it.weeks.map((w) => <td key={w.week} style={css(td + (w.in_stock < 0.7 ? "; color: #9a5b00; font-weight: 700" : ""))}>{Math.round(w.in_stock * 100)}%</td>)}</tr>
                    <tr><td style={css(td + "; font-weight: 600")}>Sold per hour in stock</td>{it.weeks.map((w) => <td key={w.week} style={css(td)}>{w.per_hour}</td>)}</tr>
                  </tbody>
                </table></div>
                <p style={css("font-size: 12px; color: #5b7064")}>Against the {it.peers} products in category {it.category} at this store: per day {it.ranks.per_day} percentile, per hour in stock {it.ranks.per_hour}; weeks 1–4 {it.ranks.h1}, weeks 5–8 {it.ranks.h2}. Slow means at or below the 25th percentile.</p>
              </div>

              <div style={css("display: flex; flex-wrap: wrap; gap: 18px")}>
                <div style={css("flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
                  <p style={css(label)}>EVIDENCE</p>
                  <div style={css("overflow-x: auto")}><table style={css("width: 100%; border-collapse: collapse; font-size: 13px")}>
                    <thead><tr style={css("text-align: left; color: #5b7064")}><th style={css(th)}>Record</th><th style={css(th)}>Value</th><th style={css(th)}>Source</th><th style={css(th)}>Received</th></tr></thead>
                    <tbody>{it.ev.map((e) => (<tr key={e.f}><td style={css(td)}>{e.f}</td><td style={css(td)}>{e.v}</td><td style={css(td)}>{e.s}</td><td style={css(td + "; white-space: nowrap")}>{e.t}</td></tr>))}</tbody>
                  </table></div>
                </div>
                <div style={css("flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
                  <p style={css(label)}>RULES CHECKED, IN ORDER</p>
                  <div style={css("display: flex; flex-direction: column; gap: 7px; font-size: 14px")}>
                    {it.rules.map(([s, t]) => (<p key={t}><span style={css(ruleStyle[s])}>{s === "Pass" ? "No" : s === "Fired" ? "Yes" : "—"}</span> · {t}</p>))}
                  </div>
                  <p style={css("font-size: 12px; color: #5b7064")}>The first rule that applies decides; later rules aren’t checked.</p>
                </div>
              </div>

              <div style={css("border: 1px solid #13573b; border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px")}>
                <p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #13573b")}>{recLabel}</p>
                <p style={css("font-size: 16px; font-weight: 600; color: #0c3f2a")}>{it.rec}</p>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                <label htmlFor="ae-review-notes" style={css("font-size: 13px; font-weight: 600")}>Review notes</label>
                <textarea id="ae-review-notes" style={css("min-height: 60px; border: 1px solid #cfe3d6; border-radius: 8px; padding: 8px 10px; font: inherit; font-size: 14px")} placeholder="Why you chose this decision"></textarea>
                <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                  {it.btn.map((b, i) => (<button key={b} type="button" style={css(i === 0 ? "background: #13573b; color: #fff; border: 0; border-radius: 8px; padding: 11px 18px; font: inherit; font-weight: 600; min-height: 44px" : "background: #fff; color: #10241b; border: 1px solid #b9d6c2; border-radius: 8px; padding: 11px 18px; font: inherit; min-height: 44px")}>{b}</button>))}
                </div>
              </div>
              <p style={css("font-size: 12px; color: #5b7064")}>Source: release {AE.release} run (simulated preview); every product matches the serving records. “Received” is when each record reached Accord, store time.</p>
            </div>
          </div>
        </div>
      </section>

      <ProofBar id="assortment" title="What happened next" intro={`The ${bt.cutoff} review, back-tested: each exit list checked against the next 5 weeks of real sales in the same stores.`} />

      <section style={css("background: #0c3f2a; color: #fff; border-radius: 14px; padding: 26px 28px; display: flex; flex-direction: column; gap: 16px; margin-top: 18px")}>
        <div style={css("display: flex; flex-direction: column; gap: 4px")}><BasisChip basis="real" /><h2 style={css("font-size: 24px")}>Which exit list would you have regretted?</h2></div>
        <div style={css("display: flex; flex-wrap: wrap; gap: 18px; align-items: stretch")}>
          <div style={css("flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 12px")}>
            <p style={css("font-size: 13px; color: #cfe3d6")}>Products on each list that went on to sell in the top half of their category over the next 5 weeks</p>
            {[["The usual rule: bottom quarter by sales per day", bt.habit, "#f0b866"], ["Accord: bottom quarter per hour in stock, in both months", bt.accord, "#9fe3bd"]].map(([t, x, c]) => (
              <div key={t} style={css("display: flex; flex-direction: column; gap: 4px")}>
                <p style={css("font-size: 14px; color: #e6f3ea")}>{t} · {x.n} products</p>
                <div style={css("display: flex; height: 22px; border-radius: 6px; overflow: hidden; background: rgba(255,255,255,.08)")}><span style={css(`width: ${x.top_half_share * 100 * 3}%; background: ${c}`)}></span></div>
                <p style={css("font-size: 13px; color: #cfe3d6")}><strong style={css(`color: ${c}`)}>{pctOf(x.top_half_share)}</strong> ({x.top_half_next_5_weeks}) became top-half sellers</p>
              </div>
            ))}
            <p style={css("font-size: 14px; color: #cfe3d6")}>The {bt.held_back.n} products the usual rule would have cut and Accord didn’t were the risky ones: {pctOf(bt.held_back.top_half_share)} of them sold in the top half next. {bt.held_back.n === bt.fix.n + bt.watch.n ? `Every one was either missing from the shelf (${bt.fix.n}) or slow for only one month (${bt.watch.n}).` : "Most were missing from the shelf, or slow for only one month."}</p>
          </div>
          <div style={css("flex: 1 1 300px; min-width: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px")}>
            {[[String(bt.fix.n), `sent to Replenishment instead; ${pctOf(bt.fix.top_half_share)} became top-half sellers once judged fairly`], [String(bt.watch.n), `kept for one weak month; ${pctOf(bt.watch.top_half_share)} sold in the top half next`], [String(bt.too_few_peers), "store-products not ranked: fewer than 4 products in the category"], [String(AE.counts.exit), "exits this month with a plan for all four teams"]].map(([v, l]) => (
              <div key={l} style={css("background: rgba(255,255,255,.08); border-radius: 12px; padding: 12px 14px")}><p style={css("font-size: 24px; font-weight: 700; color: #9fe3bd")}>{v}</p><p style={css("font-size: 13px; color: #e6f3ea")}>{l}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section style={css("display: flex; flex-direction: column; gap: 4px; margin-top: 18px")}>
        <h2 style={css("font-size: 26px; color: #0c3f2a; margin-bottom: 8px")}>Questions category teams ask</h2>
        {[["Does Accord drop products on its own?", "No. Every exit is a recommendation to the Category Manager. Approving it sends each team its part of the plan; until then nothing changes in replenishment, orders, prices or deliveries."],
          ["Why per hour in stock, not per day?", "Because a product that is off the shelf half the day can only sell half as much. Ranking per hour it was actually there separates products customers don’t want from products they couldn’t find. The data needs hourly shelf status, which most point-of-sale and inventory systems already record."],
          ["Who does it compare a product with?", "The other products in the same category in the same store, ranked as percentiles. Categories with fewer than 4 products aren’t ranked, because the comparison wouldn’t be fair."],
          ["What about new products, or ones on promotion?", "A product needs 8 full weeks of sales history before it is judged; anything newer is held. Your policy can exclude products in launch or on promotion from the review."],
          ["Why is there no money figure?", "Exit decisions in this preview are measured in units, on real sales. Margin and space value depend on your prices and planograms, which a pilot adds from your own data."]].map(([q, a]) => (
          <details key={q} style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>{q}</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>{a}</p></details>
        ))}
      </section>

      <section style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; background: #f6f4ef; border-radius: 14px; padding: 24px 28px; margin-top: 18px")}>
        <div style={css("display: flex; flex-direction: column; gap: 4px")}><h2 style={css("font-size: 24px; color: #0c3f2a")}>See which products you would have cut too early.</h2><p style={css("font-size: 15px; color: #3d5446")}>One read-only extract of daily sales with shelf hours and your category tree. We replay your last review and show these same numbers on your data.</p></div>
        <a href="#ar-offer" style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px")}>Start with a replay</a>
      </section>
    </div>
  );
}
