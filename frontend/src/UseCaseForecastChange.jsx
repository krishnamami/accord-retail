import React, { useEffect, useRef, useState } from "react";
import "./use-case-forecast.css";
import { FC } from "./use-case-forecast-data.js";
import ProofBar, { BasisChip } from "./ProofBar.jsx";

// Forecast Change Response use case page (Merchandise & Supply Planning). Same layout language as the Markdown page;
// every case and figure comes from use-case-forecast-data.js, generated from the verified WB05 serving data.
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
  { key: "resplit", line: "lines re-split within policy and released at 23:00", hint: "Demand Planner reviews at 8:00", label: "Re-split released", question: "Keep tonight’s re-split?", tag: "Released", tagStyle: "background: #d9efdf; color: #13573b" },
  { key: "escalate", line: "lines still short after every allowed move", hint: "Replenishment Lead decides", label: "Needs more stock", question: "Find more stock, or accept the risk?", tag: "Escalate", tagStyle: "background: #f8ddd3; color: #6b2412" },
  { key: "buyer", line: "lines cancelled, or pegged short of the ordered units", hint: "Buyer verifies", label: "Order line doesn’t add up", question: "Is this order line still right?", tag: "Verify line", tagStyle: "background: #fbe6bd; color: #5c3a00" },
];
const ROUTINE = [
  { key: "covered", label: "Forecast moved, still covered" },
  { key: "immaterial", label: "Change too small to act on" },
];
const ORDER = Q.map((q) => q.key);
const card = "background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px";
const iconBox = "width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center";
const th = "padding: 6px 8px; border-bottom: 1px solid #cfe3d6";
const td = "padding: 6px 8px; border-bottom: 1px solid #e3ebe5";
const label = "font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064";

function Icon({ d }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

function FlowVisual() {
  const t = [["22:00", "New forecast"], ["23:00", "Re-split released"], ["04:00", "DC picks"], ["06:00", "Stores receive"]];
  const box = (x, y, w, h, fill, stroke) => <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={stroke} strokeWidth="1.5" />;
  return (
    <svg viewBox="0 0 380 300" style={css("width: 100%; height: 100%; display: block")} role="img" aria-label="Overnight timeline: a new forecast at 22:00 shows store 151 running out; 7 units move from store 182 to store 151 before the DC picks at 04:00, and both stores receive at 06:00">
      <rect width="380" height="300" fill="#0f1d27" />
      <g fontFamily="system-ui, sans-serif" fill="#fff">
        <line x1="40" y1="40" x2="340" y2="40" stroke="#4b6473" strokeWidth="2" />
        {t.map(([h, l], i) => (
          <g key={h}>
            <circle cx={40 + i * 100} cy="40" r="6" fill={i === 1 ? "#2f8a5f" : "#9fb3bf"} />
            <text x={40 + i * 100} y="26" fontSize="12" fontWeight="700" textAnchor="middle">{h}</text>
            <text x={40 + i * 100} y="62" fontSize="10" fill="#b9c8d1" textAnchor="middle">{l}</text>
          </g>
        ))}
        {box(20, 132, 86, 70, "#17303f", "#7fb8e8")}
        <text x="63" y="160" fontSize="13" fontWeight="700" textAnchor="middle">DC</text>
        <text x="63" y="178" fontSize="10" fill="#b9c8d1" textAnchor="middle">one PO line</text>
        <text x="63" y="192" fontSize="10" fill="#b9c8d1" textAnchor="middle">same quantity</text>
        <path d="M106 150 C150 150 160 112 214 112" stroke="#9fb3bf" strokeWidth="1.5" fill="none" />
        <path d="M106 184 C150 184 160 226 214 226" stroke="#9fb3bf" strokeWidth="1.5" fill="none" />
        {box(214, 84, 146, 58, "#3a1c14", "#e8826a")}
        <text x="226" y="105" fontSize="12" fontWeight="700">Store 151</text>
        <text x="226" y="122" fontSize="10" fill="#f3c2b5">forecast 31, plan for 38 · has 24</text>
        <text x="226" y="135" fontSize="10" fill="#f3c2b5">14 short tomorrow</text>
        {box(214, 198, 146, 58, "#13302a", "#2f8a5f")}
        <text x="226" y="219" fontSize="12" fontWeight="700">Store 182</text>
        <text x="226" y="236" fontSize="10" fill="#bfe3cc">plan for 39 · plenty on hand</text>
        <text x="226" y="249" fontSize="10" fill="#bfe3cc">still 37 left after giving 14</text>
        <path d="M300 196 L300 146" stroke="#f0b866" strokeWidth="3" markerEnd="url(#fa)" />
        <defs><marker id="fa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0b866" /></marker></defs>
        <rect x="308" y="160" width="56" height="22" rx="11" fill="#f0b866" /><text x="336" y="175" fontSize="11" fontWeight="700" fill="#3b2500" textAnchor="middle">14 units</text>
        <text x="190" y="286" fontSize="11" fill="#b9c8d1" textAnchor="middle">Real case from the preview run · Sun 23 Jun, SKU 486</text>
      </g>
    </svg>
  );
}

const usd = (n) => "$" + n.toLocaleString("en-US");
const pct = (s) => s.replace(/^[-+]/, "");

export default function UseCaseForecastChange() {
  const [st, setSt] = useState({ picked: "resplit", sel: 0, auto: true, full: false, flip: false, all: false });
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
    setSt((prev) => prev.auto ? { ...prev, picked: ORDER[(ORDER.indexOf(prev.picked) + 1) % ORDER.length], sel: 0, all: false, flip: !prev.flip } : prev);
  }, [tick]);

  const counts = FC.counts;
  const team = Q.reduce((n, q) => n + (counts[q.key] || 0), 0);
  const routine = FC.total - team;
  const picked = Q.find((q) => q.key === st.picked) || Q[0];
  const list = FC.cases.filter((c) => c.q === picked.key);
  const sel = Math.min(st.sel, list.length - 1);
  const it = list[sel];
  const qi = Q.indexOf(picked);
  const pick = (patch) => set({ all: false, ...patch, auto: false, flip: !st.flip });
  const shadow = "box-shadow: 0 30px 70px rgba(12, 63, 42, .22), 0 6px 16px rgba(0, 0, 0, .08); background: #fff; border: 1px solid #cfe3d6; border-radius: 14px; overflow: hidden; ";
  const win = st.full ? shadow + "position: fixed; inset: 24px; z-index: 41; overflow: auto" : shadow;
  const ruleStyle = { Pass: "color: #13573b; font-weight: 700", Fired: "color: #9a5b00; font-weight: 700", Held: "color: #5b7064; font-weight: 700" };
  const r = FC.replay;
  const run = FC.run.by_step;
  const rest = it.stores.filter((s) => s.change === 0 && !s.short);
  const shownStores = st.all || picked.key !== "resplit" ? it.stores : it.stores.filter((s) => s.change !== 0 || s.short);
  const needsSupply = usd(r.lost_sales_planned_usd - r.lost_sales_avoided_usd);
  const rel = r.released, sug = r.suggested_step7;
  const recLabel = picked.key === "resplit" ? "RELEASED WITHIN POLICY · DEMAND PLANNER REVIEWS AT 8:00" : "RECOMMENDED DECISION · " + it.owner.toUpperCase();
  const pill = (h) => "background: #13573b; color: #fff; font-size: 12px; font-weight: 700; border-radius: 6px; padding: 2px 7px; flex: none";

  return (
    <div className="ucs ucfc">
      <nav aria-label="Breadcrumb" style={css("font-size: 13px; color: #5b7064; display: flex; gap: 8px; flex-wrap: wrap")}><a href="#ar-cases" style={css("color: #5b7064; text-decoration: none")}>Use Cases</a><span aria-hidden="true">›</span><a href="#ar-cases-forecast" style={css("color: #5b7064; text-decoration: none")}>Merchandise &amp; Supply Planning</a><span aria-hidden="true">›</span><span aria-current="page" style={css("color: #10241b; font-weight: 600")}>Forecast Change Response</span></nav>

      <section style={css("display: flex; flex-wrap: wrap; background: #f6f4ef; border-radius: 16px; overflow: hidden")}>
        <div style={css("flex: 1 1 420px; padding: 36px 40px; display: flex; flex-direction: column; justify-content: center; gap: 16px")}>
          <span style={css("display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}><span style={css("background: #d9efdf; color: #13573b; font-size: 12px; font-weight: 700; letter-spacing: .06em; border-radius: 999px; padding: 6px 14px")}>FORECAST CHANGE RESPONSE</span><span style={css("background: #fbe6bd; color: #5c3a00; font-size: 12px; font-weight: 700; letter-spacing: .06em; border-radius: 999px; padding: 6px 14px")}>PREVIEW</span></span>
          <h1 style={css("font-size: 44px; line-height: 1.06; letter-spacing: -.02em; color: #0c3f2a; text-wrap: balance")}>The Forecast Changed Tonight.<br />Tomorrow’s Delivery Plan Didn’t.</h1>
          <p style={css("font-size: 19px; line-height: 1.45; color: #10241b; max-width: 620px")}>Planning re-forecasts at 22:00. The store split for tomorrow’s 06:00 delivery was fixed days ago, from Replenishment’s stock figures and the Buyer’s supplier order. Accord reconciles them before the DC starts picking at 04:00, so one store doesn’t run out while the next gets stock it won’t sell.</p>
          <div style={css("display: flex; flex-wrap: wrap; gap: 8px")}>
            {[["22:00", "Check every line", "Tomorrow’s forecast against each store’s published stock and today’s sales."], ["23:00", "Release within policy", "Re-splits inside your limits go to the DC. Everything else goes to the team that owns it."], ["08:00", "Review in the morning", "The Demand Planner sees every release with its evidence, and can tighten the policy."]].map(([h, t, d]) => (
              <div key={t} style={css("flex: 1 1 160px; background: #fff; border: 1px solid #e3ddd0; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px")}><span style={css("display: flex; align-items: center; gap: 8px")}><span style={css(pill(h))}>{h}</span><strong style={css("font-size: 14px; color: #0c3f2a")}>{t}</strong></span><span style={css("font-size: 13px; color: #3d5446")}>{d}</span></div>
            ))}
          </div>
          <div style={css("display: flex; gap: 16px; flex-wrap: wrap; align-items: center")}>
            <button type="button" data-request-demo style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; font-weight: 600; font-size: 16px; border: 0; cursor: pointer; font-family: inherit")}>Request a demo</button>
            <a href="/docs/how-we-test#forecast" style={css("color: #13573b; font-weight: 600; font-size: 15px")}>How we test these numbers →</a>
          </div>
        </div>
        <div style={css("flex: 1 1 380px; min-width: 0; min-height: 420px; position: relative; overflow: hidden; background: #0f1d27")}><FlowVisual /></div>
      </section>

      <ProofBar id="forecast" />

      <section style={css("display: flex; flex-direction: column; gap: 18px; margin-top: 8px")}>
        <div style={css("display: flex; flex-direction: column; gap: 8px; max-width: 900px")}><h2 style={css("font-size: 30px; line-height: 1.15; color: #0c3f2a")}>Three Teams Wrote Tomorrow’s Delivery. Only One Saw the New Forecast.</h2><p style={css("font-size: 16px; color: #3d5446")}>A re-split looks like a planning decision, but it rests on other teams’ records. Accord reads all three, and sends each problem to the team that can fix it.</p></div>
        <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px")}>
          <div style={css(card)}><p style={css(label)}>STOCK &amp; REPLENISHMENT</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Published each store’s stock</h3><p style={css("font-size: 14px; color: #3d5446")}>Accord starts from the figure each store published at last close. A store without one keeps its units and is flagged, never used as a donor. When a re-split can’t close the gap, the Replenishment Lead finds more stock.</p></div>
          <div style={css(card)}><p style={css(label)}>PO &amp; SHIPMENT EXCEPTIONS</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Owns the supplier line</h3><p style={css("font-size: 14px; color: #3d5446")}>The supplier quantity never changes. A cancelled line, or one whose store pegs don’t add up, goes to the Buyer before any units move.</p></div>
          <div style={css(card)}><p style={css(label)}>MERCHANDISE &amp; SUPPLY PLANNING</p><h3 style={css("font-size: 17px; color: #0c3f2a")}>Sets the policy, reviews the result</h3><p style={css("font-size: 14px; color: #3d5446")}>The Demand Planner decides in advance how far a split may move (3 units and 20%, a 20% donor buffer). Inside that, Accord releases overnight; outside it, nothing moves without a person.</p></div>
        </div>
      </section>

      <section style={css("display: flex; flex-direction: column; gap: 10px; margin-top: 8px")}>
        <div style={css("display: flex; flex-direction: column; gap: 6px; max-width: 900px")}><h2 style={css("font-size: 26px; color: #0c3f2a")}>Inside the workbench</h2>
          <p style={css("font-size: 15px; color: #3d5446")}>The release {FC.release} run for {FC.delivery}’s deliveries, checked at 22:00 store time the night before with only the data that had arrived by then. Sales are real; orders and stock positions are simulated. Pick a reason, then a line, to see why it landed there.</p></div>
        {st.full && <div onClick={() => set({ full: false })} style={css("position: fixed; inset: 0; background: rgba(12, 32, 24, .6); z-index: 40")}></div>}
        <div ref={windowRef} onMouseEnter={() => { hoverRef.current = true; }} onMouseLeave={() => { hoverRef.current = false; }} style={css(win)}>
          <div style={css("background: #11281f; padding: 14px 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px")}>
            <span style={css("font-weight: 700; font-size: 18px; color: #d4eedc")}>Accord · Forecast Change Response</span>
            <span style={css("display: flex; align-items: center; gap: 14px; font-size: 13px; color: #b9d6c2")}>
              <span style={css("display: inline-flex; align-items: center; gap: 6px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #f0b866")}></span>Deliveries {FC.delivery} · 22:00 check · simulated preview</span>
              <button type="button" onClick={() => set({ auto: !st.auto })} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{st.auto ? "❚❚ Pause tour" : "▶ Play tour"}</button>
              <button type="button" onClick={() => set({ full: !st.full })} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{st.full ? "Close ✕" : "Full screen ↗"}</button>
            </span>
          </div>
          <div style={css("display: flex; flex-wrap: wrap; background: #fbfaf7")}>
            <nav aria-label="Workbench queues" style={css("flex: 1 1 230px; max-width: 290px; border-right: 1px solid #e3ebe5; padding: 14px 12px; display: flex; flex-direction: column; gap: 4px; font-size: 14px")}>
              <div style={css("padding: 4px 12px 10px; border-bottom: 1px solid #e3ebe5; margin-bottom: 6px")}>
                <p style={css("font-size: 13px; color: #5b7064")}>Tonight Accord checked</p>
                <p style={css("font-size: 20px; font-weight: 700; color: #0c3f2a")}>{FC.total} PO lines due tomorrow</p>
                <div style={css("display: flex; height: 8px; border-radius: 4px; overflow: hidden; margin: 8px 0 6px")}><span style={css(`flex: ${counts.resplit || 0}; background: #2f8a5f`)}></span><span style={css(`flex: ${(counts.escalate || 0) + (counts.buyer || 0)}; min-width: 6px; background: #d99a2b`)}></span><span style={css(`flex: ${routine}; background: #cfe3d6`)}></span></div>
                <p style={css("font-size: 12px; color: #3d5446")}><strong style={css("color: #13573b")}>{counts.resplit} re-split</strong> · <strong style={css("color: #5c3a00")}>{(counts.escalate || 0) + (counts.buyer || 0)} need a person</strong> · {routine} unchanged</p>
              </div>
              <p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064; padding: 4px 12px")}>THE {team} THAT CHANGED OR NEED A TEAM</p>
              {Q.map((q) => {
                const on = q.key === picked.key;
                return (
                  <button key={q.key} type="button" onClick={() => pick({ picked: q.key, sel: 0 })} style={css("display: flex; align-items: center; gap: 12px; text-align: left; width: 100%; border-radius: 8px; padding: 10px 12px; min-height: 44px; font: inherit; font-size: 14px; cursor: pointer; " + (on ? "background: #d4eedc; border: 0; border-left: 3px solid #13573b; color: #0c3f2a; font-weight: 600" : "background: transparent; border: 0; border-left: 3px solid transparent; color: #10241b"))}>
                    <strong style={css("font-size: 24px; line-height: 1; min-width: 30px; color: #0c3f2a")}>{counts[q.key] || 0}</strong>
                    <span style={css("flex: 1; display: flex; flex-direction: column; gap: 2px")}><span>{q.label}</span><span style={css("font-size: 12px; font-weight: 400; color: #5b7064")}>{q.hint}</span>
                      {on && st.auto && <span style={css("display: block; height: 3px; background: #cfe3d6; border-radius: 2px; margin-top: 4px; overflow: hidden")}><span key={tick} style={css("display: block; height: 100%; background: #13573b; animation: wbFill 6s linear forwards")}></span></span>}
                    </span>
                  </button>
                );
              })}
              <p style={css("font-size: 13px; color: #5b7064; padding: 12px 12px 0; border-top: 1px solid #e3ebe5; margin-top: 8px")}>Unchanged · {routine}<br /><span style={css("font-size: 12px")}>{ROUTINE.map((x) => `${counts[x.key] || 0} ${x.label.toLowerCase()}`).join(" · ")}</span></p>
            </nav>

            <div key={st.picked + st.sel} style={css("flex: 999 1 460px; min-width: 0; padding: 22px 26px; display: flex; flex-direction: column; gap: 20px; animation: " + (st.flip ? "wbInA" : "wbInB") + " .45s ease-out")}>
              <div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 10px; background: #f1f6f2; border: 1px solid #e3ebe5")}>
                <p style={css("font-size: 15px; color: #0c3f2a; font-weight: 600")}>{counts[picked.key]} {picked.line} <span style={css("font-weight: 400; color: #5b7064; font-size: 13px")}>· {list.length < counts[picked.key] ? `showing ${list.length} of them; pick one to open it` : "pick one to open it"}</span></p>
                <div style={css("display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 6px")}>
                  {list.map((x, i) => (
                    <button key={x.key} type="button" onClick={() => pick({ sel: i })} style={css("display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 8px 10px; border-radius: 8px; font: inherit; text-align: left; cursor: pointer; min-height: 44px; " + (i === sel ? "background: #d4eedc; border: 1px solid #13573b; color: #0c3f2a" : "background: #fff; border: 1px solid #e3ebe5; color: #10241b"))}><strong style={css("font-size: 13px")}>{x.name}</strong><span style={css("font-size: 12px; color: #5b7064")}>{x.fact}</span></button>
                  ))}
                </div>
              </div>

              <div style={css("display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; align-items: flex-start")}>
                <div>
                  <p style={css("font-size: 13px; font-weight: 700; letter-spacing: .04em; color: #13573b")}>Reason {qi + 1} of {Q.length} · {picked.label} · {counts[picked.key]} of {FC.total}</p>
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

              {it.stores.length > 0 && (
                <div style={css("display: flex; flex-direction: column; gap: 8px")}>
                  <p style={css(label)}>STORES ON THIS LINE · UNITS</p>
                  <div style={css("overflow-x: auto")}><table style={css("width: 100%; border-collapse: collapse; font-size: 13px")}>
                    <thead><tr style={css("text-align: left; color: #5b7064")}><th style={css(th)}>Store</th><th style={css(th)}>Published stock</th><th style={css(th)}>Sold today</th><th style={css(th)}>Before delivery</th><th style={css(th)}>Forecast tomorrow</th><th style={css(th)} title="Forecast plus the bias cover: how far forecasts ran under actual demand on finished days">Plan for</th><th style={css(th)}>Planned</th><th style={css(th)}>New split</th><th style={css(th)}>Left after tomorrow</th></tr></thead>
                    <tbody>
                      {shownStores.map((s) => (
                        <tr key={s.store}>
                          <td style={css(td + "; font-weight: 600")}>{s.store}</td><td style={css(td)}>{s.position}</td><td style={css(td)}>{Math.round(s.sold)}</td><td style={css(td)}>{Math.round(s.before)}</td><td style={css(td)}>{s.forecast}</td><td style={css(td)}>{Math.round(s.need ?? s.forecast)}</td><td style={css(td)}>{s.peg}</td>
                          <td style={css(td + "; font-weight: 700; color: " + (s.change > 0 ? "#13573b" : s.change < 0 ? "#9a5b00" : "#10241b"))}>{s.proposed}{s.change !== 0 && <span style={css("font-weight: 500; font-size: 12px")}> ({s.change > 0 ? "+" : ""}{s.change})</span>}</td>
                          <td style={css(td + (s.short ? "; color: #9a2b12; font-weight: 700" : ""))}>{Math.round(s.after)}{s.short && " short"}</td>
                        </tr>
                      ))}
                      {it.flagged.map((g) => (
                        <tr key={"g" + g.store} style={css("color: #5b7064")}><td style={css(td + "; font-weight: 600")}>{g.store}</td><td style={css(td)} colSpan={5}>{g.reason}</td><td style={css(td)}>{g.peg}</td><td style={css(td)}>{g.peg} (kept)</td><td style={css(td)}>—</td></tr>
                      ))}
                    </tbody>
                  </table></div>
                  {picked.key === "resplit" && rest.length > 0 && (
                    <button type="button" onClick={() => set({ all: !st.all, auto: false })} style={css("align-self: flex-start; background: transparent; border: 0; padding: 0; font: inherit; font-size: 13px; color: #13573b; text-decoration: underline; cursor: pointer")}>{st.all ? "Show only the stores that change" : `Show the ${rest.length} other stores, which keep their units`}</button>
                  )}
                  <p style={css("font-size: 12px; color: #5b7064")}>Before delivery = published stock minus today’s sales (recorded to 21:00, last hour estimated). Left after tomorrow = before delivery + new split − tomorrow’s forecast. The new split always adds up to the same supplier quantity.</p>
                </div>
              )}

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
                <label htmlFor="fc-review-notes" style={css("font-size: 13px; font-weight: 600")}>Review notes</label>
                <textarea id="fc-review-notes" style={css("min-height: 60px; border: 1px solid #cfe3d6; border-radius: 8px; padding: 8px 10px; font: inherit; font-size: 14px")} placeholder="Why you chose this decision"></textarea>
                <div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
                  {it.btn.map((b, i) => (<button key={b} type="button" style={css(i === 0 ? "background: #13573b; color: #fff; border: 0; border-radius: 8px; padding: 11px 18px; font: inherit; font-weight: 600; min-height: 44px" : "background: #fff; color: #10241b; border: 1px solid #b9d6c2; border-radius: 8px; padding: 11px 18px; font: inherit; min-height: 44px")}>{b}</button>))}
                </div>
              </div>
              <p style={css("font-size: 12px; color: #5b7064")}>Source: release {FC.release} run (simulated preview); every line matches the serving records. “Received” is when each record reached Accord, store time.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={css("background: #0c3f2a; color: #fff; border-radius: 14px; padding: 26px 28px; display: flex; flex-direction: column; gap: 16px; margin-top: 18px")}>
        <div style={css("display: flex; flex-direction: column; gap: 4px")}><BasisChip basis="mixed" /><h2 style={css("font-size: 24px")}>What happened next</h2><p style={css("font-size: 14px; color: #cfe3d6")}>{FC.run.nights} review nights, 21 June – 2 July 2024: every decision replayed against the stock that actually left the shelf and the demand that actually came.</p></div>
        <div style={css("display: flex; flex-wrap: wrap; gap: 18px; align-items: stretch")}>
          <div style={css("flex: 1 1 380px; min-width: 0; display: flex; flex-direction: column; gap: 10px")}>
            <p style={css("font-size: 13px; color: #cfe3d6")}>Lost sales across all {r.lines_replayed} next-day deliveries, at simulated shelf prices</p>
            <div style={css("display: flex; height: 26px; border-radius: 6px; overflow: hidden")}><span style={css(`flex: ${rel.usd}; background: #9fe3bd`)}></span><span style={css(`flex: ${sug.usd}; background: #d9f2e3`)}></span><span style={css(`flex: ${r.lost_sales_planned_usd - r.lost_sales_avoided_usd}; background: #f0b866`)}></span></div>
            <p style={css("font-size: 14px; color: #e6f3ea")}><strong style={css("color: #9fe3bd")}>{usd(rel.usd)}</strong> avoided by re-splits released overnight · <strong style={css("color: #d9f2e3")}>{usd(sug.usd)}</strong> more if the Replenishment Lead takes Accord’s partial re-splits · <strong style={css("color: #f0b866")}>{needsSupply}</strong> needed more stock than any split could give</p>
            <p style={css("font-size: 13px; color: #cfe3d6")}>Accord plans for forecast plus a bias cover (17–24% across these nights; {Math.round(FC.cover * 100)}% on the night shown above): how far forecasts had run under actual demand on days already finished, so the correction never looks ahead.</p>
            <p style={css("font-size: 14px; color: #cfe3d6")}>The last number is the honest part. Moving units fixes a wrong split; it can’t create stock. Accord sends those lines to the Replenishment Lead instead of quietly shipping the plan.</p>
          </div>
          <div style={css("flex: 1 1 300px; min-width: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px")}>
            {[[pct(r.split_change), `fewer units short on the ${r.split_lines} re-split lines`], [`${r.split_verdict.fewer} / ${r.split_verdict.same} / ${r.split_verdict.more}`, "re-splits: better / no change / worse"], [String(run["7"]), "lines escalated for more stock"], [String(run["1"]), "order lines sent to the Buyer first"]].map(([v, l]) => (
              <div key={l} style={css("background: rgba(255,255,255,.08); border-radius: 12px; padding: 12px 14px")}><p style={css("font-size: 24px; font-weight: 700; color: #9fe3bd")}>{v}</p><p style={css("font-size: 13px; color: #e6f3ea")}>{l}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section style={css("display: flex; flex-direction: column; gap: 16px; margin-top: 18px; background: #0f1d27; border-radius: 20px; padding: 30px; color: #fff")}>
        <div style={css("display: flex; flex-direction: column; gap: 6px; max-width: 900px")}><p style={css("font-size: 12px; font-weight: 700; letter-spacing: .08em; color: #9fe3bd")}>THE FORECAST BEHIND EVERY MOVE</p><h2 style={css("font-size: 30px; line-height: 1.15")}>No forecast is right. The policy is built for that.</h2><p style={css("font-size: 16px; color: #c9d6dd")}>Each night the delivery-day forecast is retrained on the latest real sales. Over the {r.forecast.store_days.toLocaleString("en-US")} store-days in this run, this is how close it came.</p></div>
        <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px")}>
          {[[r.forecast.wape, "average miss, as a share of actual demand (WAPE)"], [r.forecast.bias.replace("-", "−"), "bias: forecasts ran this far below actual demand"], [r.forecast.within_30pct, "of store-days landed within ±30% of actual"]].map(([v, l]) => (
            <div key={l} style={css("background: #17303f; border-radius: 12px; padding: 14px 16px")}><p style={css("font-size: 28px; font-weight: 700; color: #9fe3bd")}>{v}</p><p style={css("font-size: 13px; color: #e6eef2")}>{l}</p></div>
          ))}
        </div>
        <p style={css("font-size: 15px; color: #e6eef2; max-width: 900px")}>That’s why a donor store keeps 20% of its own forecast and changes under 3 units are ignored: Accord only moves stock when the case holds up despite the error. Because this forecast ran low, the first thing to tune in a pilot is the donor buffer, or your own forecast replaces ours entirely.</p>
      </section>

      <section style={css("display: flex; flex-direction: column; gap: 4px; margin-top: 18px")}>
        <h2 style={css("font-size: 26px; color: #0c3f2a; margin-bottom: 8px")}>Questions planning teams ask</h2>
        {[["Who approves a re-split at midnight?", "Nobody has to. Your Demand Planner sets the limits in advance: how big a forecast change counts, and how much each donor store keeps. Re-splits inside those limits go to the DC at 23:00 and are listed for the morning review. Anything outside them waits for a person."],
          ["Does Accord change our purchase orders?", "No. It only changes how tomorrow’s units are split between the stores already on the line. The supplier quantity, date and price stay as ordered."],
          ["What if a re-split can’t fix it?", "Then nothing useful moves and the line goes to the Replenishment Lead with the stores and units still short, so they can expedite, transfer or top up, or accept the risk knowingly."],
          ["Which forecast does it use?", "Your latest forecast version published by the 22:00 cutoff. In this preview it is Accord’s own demand estimate, retrained each night on the public sales data."],
          ["What if the DC has already picked, or a store’s stock figure is missing?", "Once the shipping notice shows the line allocated, the split is left alone; in this preview the DC cutoff is 04:00. A store without a published stock figure keeps its units and is flagged; Accord never moves stock to or from a store it can’t see."]].map(([q, a]) => (
          <details key={q} style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>{q}</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>{a}</p></details>
        ))}
      </section>

      <section style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; background: #f6f4ef; border-radius: 14px; padding: 24px 28px; margin-top: 18px")}>
        <div style={css("display: flex; flex-direction: column; gap: 4px")}><h2 style={css("font-size: 24px; color: #0c3f2a")}>See which deliveries you would have split differently.</h2><p style={css("font-size: 15px; color: #3d5446")}>One read-only extract of your POs, pegs, store stock and forecasts. We replay your last few weeks and show these same numbers on your data.</p></div>
        <a href="#ar-offer" style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px")}>Start with a replay</a>
      </section>
    </div>
  );
}
