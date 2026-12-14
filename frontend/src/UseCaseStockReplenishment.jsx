import React, { useEffect, useRef, useState } from "react";
import ProofBar from "./ProofBar.jsx";
import "./use-case-stock.css";
import heroImg from "./assets/stock-replenishment-hero.jpg";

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

const TOUR_ORDER = ["count", "phantom", "dc", "stale", "lead", "item"];
const TOUR_MS = 6000;

function useWorkbench(hoverRef, visibleRef) {
  const [st, setSt] = useState({ picked: "count", sel: 0, full: false, auto: true, flip: false });
  const setState = (patch) => setSt((prev) => ({ ...prev, ...patch }));

    const green = { box: 'background: #e6f3ea; border-radius: 10px; padding: 12px; text-align: center', num: 'font-size: 28px; font-weight: 700; color: #0c3f2a; line-height: 1.1', lab: 'font-size: 13px; color: #3d5446' };
    const warn = { box: 'background: #fdf0d6; border-radius: 10px; padding: 12px; text-align: center', num: 'font-size: 28px; font-weight: 700; color: #5c3a00; line-height: 1.1', lab: 'font-size: 13px; color: #5c4510' };
    const m = (v, l, w) => ({ v, l, ...(w ? warn : green) });
    const ruleStyle = { Pass: 'color: #13573b; font-weight: 700', Fired: 'color: #9a5b00; font-weight: 700', Held: 'color: #5b7064; font-weight: 700' };
    const r = (status, text) => ({ status, text, style: ruleStyle[status] });
    const amber = 'background: #fbe6bd; color: #5c3a00; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 14px';
    const teal = 'background: #d4eedc; color: #0c3f2a; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 14px';
    const cases = [
      { key: 'count', question: 'Can we order without tonight’s count?', label: 'No stock count tonight', line: 'SKUs had no stock count tonight', hint: 'Store Ops recounts', count: 11, title: 'No count arrived tonight', sub: 'Store 18 · SKU 296 · 28 June close · owner Store Ops', tag: 'Review inventory evidence', tagStyle: amber,
        metrics: [m('None', 'Count for 28 June', true), m('16', 'Reorder point'), m('29', 'Order-up-to'), m('0', 'Open orders')],
        path: ['Store count · missing', 'Yesterday’s count · not used', 'No order calculated', 'Store Ops'],
        evidence: [{ f: 'Count for 28 June', v: 'Not received by 22:00', s: 'Store inventory' }, { f: 'Latest count on file', v: '27 June, before today’s sales', s: 'Store inventory' }, { f: 'Open orders', v: 'None', s: 'Decision history' }, { f: 'Reorder point / order-up-to', v: '16 / 29', s: 'Replenishment parameters' }],
        rules: [r('Fired', 'Tonight’s count did not arrive'), r('Held', 'An older count is not used for tonight’s order'), r('Held', 'No replenishment quantity without a valid count')],
        ai: 'Tonight’s count for this item never arrived. Yesterday’s count was taken before today’s sales, so it overstates what is on the shelf, and ordering from it could leave the store short. Accord has not calculated an order.',
        rec: 'Recount tonight. Accord re-runs this store and item as soon as the count lands.', approve: 'Request recount', deny: 'Use existing count', escalate: 'Escalate to Store Manager', followup: 'The new count reopens this case automatically.' },
      { key: 'phantom', question: 'Is the stock really on the shelf?', label: 'Stock on file, nothing selling', line: 'SKUs show stock but sold nothing', hint: 'Store Ops checks the shelf', count: 4, title: '65 on the shelf, nothing sold for 2 days', sub: 'Store 18 · SKU 783 · 28 June close · owner Store Ops', tag: 'Review inventory evidence', tagStyle: amber,
        metrics: [m('65', 'On hand at 22:00'), m('59', 'Reorder point'), m('0 · 0', 'Sold 27 and 28 June', true), m('27.6', '14-day average / day')],
        path: ['Store count · 65', 'POS sales · 0 for 2 days', 'Phantom-stock check', 'Store Ops'],
        evidence: [{ f: 'Count, 28 June 22:00', v: '65 on hand · 0 reserved', s: 'Store inventory' }, { f: 'Sales 25–28 June', v: '49 · 16 · 0 · 0', s: 'Store POS' }, { f: '14-day average', v: '27.6 a day', s: 'Store POS' }, { f: 'Open orders', v: 'None', s: 'Decision history' }, { f: 'Reorder point / order-up-to', v: '59 / 106', s: 'Replenishment parameters' }],
        rules: [r('Pass', 'Tonight’s count received'), r('Pass', 'Supplier item matches one product'), r('Fired', 'Sales stopped while stock shows on hand · phantom-stock signal'), r('Held', 'No order decision while the shelf count is in doubt')],
        ai: 'The count says the shelf is well stocked, so a reorder report would do nothing. But an item that sells about 28 a day has sold none for two days. The stock may be in the back room, damaged or missing, and the shelf could be empty.',
        rec: 'Run a cycle count before the 06:00 delivery. If the shelf is empty, correct the count so tomorrow’s run orders.', approve: 'Request cycle count', deny: 'Stock confirmed', escalate: 'Escalate to Store Manager', followup: 'A corrected count feeds tomorrow’s run.' },
      { key: 'dc', question: 'Will the DC deliver what was ordered?', label: 'DC shipped less than ordered', line: 'SKUs were short-shipped by the DC', hint: 'DC Ops explains the gap', count: 7, title: 'The DC shipped 17 of 24', sub: 'Store 18 · SKU 717 · 28 June close · owner DC Operations', tag: 'Investigate allocation', tagStyle: amber,
        metrics: [m('24', 'Ordered'), m('17', 'On the way'), m('7', 'Cancelled', true), m('15', 'Reorder point')],
        path: ['Store count · 0', 'Open order · 24', 'DC allocation · 17, 7 cancelled', 'DC Operations'],
        evidence: [{ f: 'Count, 28 June 22:00', v: '0 on hand · 0 reserved', s: 'Store inventory' }, { f: 'Store order', v: '24 approved 27 June', s: 'Decision history' }, { f: 'Supplier delivery to DC', v: 'Delivered 18:00', s: 'Supplier API' }, { f: 'DC allocation', v: '17 shipped 20:00 · 7 cancelled', s: 'ERP' }, { f: 'Reorder point / order-up-to', v: '15 / 27', s: 'Replenishment parameters' }],
        rules: [r('Pass', 'Tonight’s count received'), r('Pass', 'Supplier item matches one product'), r('Pass', 'Supplier status is current'), r('Fired', 'DC short-shipped an open order today'), r('Held', 'No new order: 17 on the way is above reorder point 15')],
        ai: 'The store sold out tonight. Yesterday’s order of 24 was approved, but the DC had only 17 to send and cancelled the other 7. The 17 arrive at 06:00 and lift the store above its reorder point of 15, so no new order is needed tonight. The open question is the 7.',
        rec: 'Count the 17 in transit. Confirm with the DC whether the 7 will ship; if not, release them in tomorrow’s order.', approve: 'Approve', deny: 'Deny', escalate: 'Escalate to Replenishment Lead', followup: 'The next count shows whether the shelf recovered.' },
      { key: 'stale', question: 'Is the supplier delivery still on track?', label: 'No delivery update from supplier', line: 'SKUs have no supplier delivery update', hint: 'Procurement chases it', count: 4, title: 'Supplier quiet for 14 hours', sub: 'Store 118 · SKU 118 · 28 June close · owner Procurement', tag: 'Investigate inbound supply', tagStyle: amber,
        metrics: [m('63', 'Available'), m('94', 'Reorder point'), m('94', 'Counted on'), m('14 h', 'Since last status', true)],
        path: ['Store count · 63', 'Open order · 94', 'Supplier status · 14 h old', 'Procurement'],
        evidence: [{ f: 'Count, 28 June 22:00', v: '63 on hand · 0 reserved', s: 'Store inventory' }, { f: 'Store order', v: '94 approved 27 June', s: 'Decision history' }, { f: 'Latest supplier status', v: 'Dispatched 08:00, nothing since', s: 'Supplier API' }, { f: 'DC allocation', v: '94 planned for this store', s: 'ERP' }, { f: 'Reorder point / order-up-to', v: '94 / 175', s: 'Replenishment parameters' }],
        rules: [r('Pass', 'Tonight’s count received'), r('Pass', 'Supplier item matches one product'), r('Fired', 'Supplier status is out of date'), r('Held', 'The 94 are not treated as reliable until the supplier confirms')],
        ai: 'The store is below its reorder point and is relying on 94 units from yesterday’s order. The supplier marked them dispatched at 08:00 and has said nothing in 14 hours, longer than your policy allows. If that shipment is late, the store runs short.',
        rec: 'Ask the supplier for a current status and ETA. Until it is confirmed, do not count on the 94.', approve: 'Request supplier update', deny: 'Status is fine', escalate: 'Escalate to Category Buyer', followup: 'A fresh status reopens this case at the next run.' },
      { key: 'lead', question: 'Should this large order go out?', label: 'Large orders need sign-off', line: 'orders are too large to release alone', hint: 'Replenishment Lead approves', count: 3, title: 'Order 276 units, over the 200 limit', sub: 'Store 18 · SKU 70 · 28 June close · approver Replenishment Lead', tag: 'Propose replenishment', tagStyle: teal,
        metrics: [m('197', 'Available'), m('269', 'Reorder point'), m('473', 'Order-up-to'), m('276', 'Proposed', true)],
        path: ['Store count · 197', 'No open order', 'Order-up-to 473 − 197', 'Replenishment Lead'],
        evidence: [{ f: 'Count, 28 June 22:00', v: '197 on hand · 0 reserved', s: 'Store inventory' }, { f: 'Open orders', v: 'None', s: 'Decision history' }, { f: 'Stock on the way', v: 'None', s: 'ERP' }, { f: 'Reorder point / order-up-to', v: '269 / 473', s: 'Replenishment parameters' }],
        rules: [r('Pass', 'Tonight’s count received'), r('Pass', 'No open order and nothing on the way'), r('Fired', 'Available 197 is below reorder point 269'), r('Fired', '276 units is over the 200-unit approval limit')],
        ai: 'This high-volume item is 72 units below its reorder point with nothing on the way. Bringing it back to order-up-to needs 276 units. That is within normal demand for the item, but above the 200-unit limit, so a lead signs off.',
        rec: 'Approve 276 units for tomorrow’s delivery.', approve: 'Approve 276 units', deny: 'Deny', escalate: 'Change quantity', followup: 'Approval releases the order to the DC.' },
      { key: 'item', question: 'Which product is this supplier code?', label: 'One code, two products', line: 'SKUs share one supplier code', hint: 'Master Data fixes it', count: 2, title: 'One supplier code, two products', sub: 'Store 118 · SKU 596 · 28 June close · owner Master Data', tag: 'Resolve product match', tagStyle: amber,
        metrics: [m('27', 'Available'), m('53', 'Reorder point'), m('48', 'Held back', true), m('2', 'Products matched', true)],
        path: ['Store count · 27', 'Open order · 48', 'Supplier code · 2 products', 'Master Data'],
        evidence: [{ f: 'Count, 28 June 22:00', v: '27 on hand · 0 reserved', s: 'Store inventory' }, { f: 'Store order', v: '48 approved 27 June', s: 'Decision history' }, { f: 'Supplier item code', v: 'Maps to SKUs 596 and 834 from 15 May', s: 'ERP item crosswalk' }, { f: 'Reorder point / order-up-to', v: '53 / 94', s: 'Replenishment parameters' }],
        rules: [r('Pass', 'Tonight’s count received'), r('Fired', 'Supplier item maps to more than one product on this date'), r('Held', 'The 48 are not counted until the match is fixed')],
        ai: 'Since 15 May the supplier’s item code points to two of our products. The 48 units on the way could be either one, so counting them here could leave the real item short and fill the wrong shelf.',
        rec: 'Confirm which product the supplier code belongs to and end-date the wrong mapping. The 48 count as soon as it is fixed.', approve: 'Fix mapping', deny: 'Mapping is correct', escalate: 'Escalate to Category Manager', followup: 'The corrected mapping applies from the next run.' }
    ];
    const I = (s, i, a, rp, inb, u, ex) => ({ s, i, a, rp, inb, u, ex });
    const items = {
      count: [I(18,296,null,16,0,0,1), I(151,486,null,51,0), I(151,6,null,15,12), I(151,634,null,13,0), I(235,122,null,43,0), I(235,6,null,15,0), I(263,26,null,24,0), I(263,847,null,11,0), I(343,296,null,14,14), I(343,99,null,60,56), I(556,841,null,26,0)],
      phantom: [I(18,783,65,59,0,0,1), I(145,596,82,80,0), I(151,21,35,33,0), I(235,215,83,80,0)],
      dc: [I(18,717,0,15,17,0,1), I(182,554,4,16,13), I(235,291,13,19,9), I(235,783,5,36,32), I(263,843,16,31,21), I(556,122,0,40,31), I(556,291,0,8,10)],
      stale: [I(118,118,63,94,94,0,1), I(145,783,0,43,52), I(555,296,0,10,15), I(555,411,0,14,16)],
      lead: [I(18,70,197,269,0,276,1), I(118,70,203,237,0,232), I(235,70,147,259,0,314)],
      item: [I(118,596,27,53,48,0,1), I(555,596,48,58,47)]
    };
    const fact = (k, it) => k === 'count' ? 'No count · reorder point ' + it.rp + (it.inb ? ' · ' + it.inb + ' on the way' : '')
      : k === 'phantom' ? it.a + ' on file · reorder point ' + it.rp + ' · no sales'
      : k === 'dc' ? it.a + ' on hand · only ' + it.inb + ' on the way'
      : k === 'stale' ? (it.ex ? 'Supplier status 14 h old' : 'Supplier events missing') + ' · ' + it.inb + ' on the way'
      : k === 'lead' ? 'Order ' + it.u + ' units · limit 200'
      : it.inb + ' on the way held · code maps to 2 products';
    const owners = { count: 'Store Ops', phantom: 'Store Ops', dc: 'DC Operations', stale: 'Procurement', lead: 'Replenishment Lead', item: 'Master Data' };
    const gen = (q, it) => {
      const k = q.key, pos = (it.a || 0) + it.inb;
      const base = { ...q, sub: 'Store ' + it.s + ' · SKU ' + it.i + ' · 28 June close · ' + (k === 'lead' ? 'approver ' : 'owner ') + owners[k] };
      const count = { f: 'Count, 28 June 22:00', v: it.a === null ? 'Not received by 22:00' : it.a + ' on hand', s: 'Store inventory' };
      const rp = { f: 'Reorder point', v: String(it.rp), s: 'Replenishment parameters' };
      const way = { f: 'On the way', v: it.inb ? String(it.inb) : 'None', s: 'ERP' };
      if (k === 'count') return { ...base, metrics: [m('None', 'Count for 28 June', true), m(String(it.rp), 'Reorder point'), m(String(it.inb), 'On the way'), m('1 day', 'Lead time')], evidence: [count, { f: 'Latest count on file', v: 'Before today’s sales', s: 'Store inventory' }, way, rp] };
      if (k === 'phantom') return { ...base, title: it.a + ' on file, no recent sales', metrics: [m(String(it.a), 'On hand at 22:00'), m(String(it.rp), 'Reorder point'), m('0', 'Sold, last 2 days', true), m(String(it.inb), 'On the way')],
        path: ['Store count · ' + it.a, 'POS sales · 0 for 2 days', 'Phantom-stock check', 'Store Ops'],
        evidence: [count, { f: 'Sales, last 2 selling days', v: '0 · 0', s: 'Store POS' }, way, rp],
        ai: 'The count says ' + it.a + ' are on hand, above the reorder point of ' + it.rp + ', so a reorder report would do nothing. But the item normally sells every day and has sold none for two days. The stock may not be on the shelf.' };
      if (k === 'dc') return { ...base, metrics: [m(String(it.a), 'On hand'), m(String(it.inb), 'On the way'), m('Short', 'DC allocation', true), m(String(it.rp), 'Reorder point')],
        title: 'The DC shipped less than the store ordered', path: ['Store count · ' + it.a, 'Open order', 'DC allocation · ' + it.inb + ' shipped', 'DC Operations'],
        evidence: [count, { f: 'Store order', v: 'Approved 27 June', s: 'Decision history' }, { f: 'DC allocation', v: it.inb + ' shipped · rest cancelled', s: 'ERP' }, rp],
        rules: [r('Pass', 'Tonight’s count received'), r('Fired', 'DC short-shipped an open order today'), pos > it.rp ? r('Held', 'No new order: ' + pos + ' on hand and on the way is above reorder point ' + it.rp) : r('Fired', 'Still at or below reorder point ' + it.rp + ' after the cut (' + pos + ')')],
        ai: 'The store has ' + it.a + ' on hand. Its open order was cut by the DC, so only ' + it.inb + ' are on the way. ' + (pos > it.rp ? 'That still covers the reorder point of ' + it.rp + ', so no new order is needed tonight. The open question is the cancelled units.' : 'That leaves ' + pos + ', at or below the reorder point of ' + it.rp + ', so the shortfall needs a decision before tomorrow’s order.'),
        rec: pos > it.rp ? 'Count the ' + it.inb + ' in transit. Confirm with the DC whether the cancelled units will ship.' : 'Confirm with the DC whether the cancelled units will ship; if not, release a new order tomorrow.' };
      if (k === 'stale') return { ...base, title: 'Supplier events missing', metrics: [m(String(it.a), 'Available'), m(String(it.rp), 'Reorder point'), m(String(it.inb), 'On the way'), m('Missing', 'Supplier events', true)],
        path: ['Store count · ' + it.a, 'Open order · ' + it.inb, 'Supplier events · missing', 'Procurement'],
        evidence: [count, { f: 'Store order', v: it.inb + ' approved 27 June', s: 'Decision history' }, { f: 'Supplier events', v: 'Expected dispatch not received', s: 'Supplier API' }, rp],
        rules: [r('Pass', 'Tonight’s count received'), r('Fired', 'Expected supplier event not received'), r('Held', 'The ' + it.inb + ' are not treated as reliable until the supplier confirms')],
        ai: 'The store has ' + it.a + ' on hand, below its reorder point of ' + it.rp + ', and is relying on ' + it.inb + ' from yesterday’s order. The supplier has not sent the events that show the order is moving. If it is late, the shelf stays empty.',
        rec: 'Ask the supplier for a current status and ETA. Until it is confirmed, do not count on the ' + it.inb + '.' };
      if (k === 'lead') return { ...base, title: 'Order ' + it.u + ' units, over the 200 limit', metrics: [m(String(it.a), 'Available'), m(String(it.rp), 'Reorder point'), m(String(it.a + it.u), 'Order-up-to'), m(String(it.u), 'Proposed', true)],
        path: ['Store count · ' + it.a, 'No open order', 'Order-up-to ' + (it.a + it.u) + ' − ' + it.a, 'Replenishment Lead'],
        evidence: [count, { f: 'Open orders', v: 'None', s: 'Decision history' }, way, { f: 'Reorder point / order-up-to', v: it.rp + ' / ' + (it.a + it.u), s: 'Replenishment parameters' }],
        rules: [r('Pass', 'Tonight’s count received'), r('Pass', 'No open order and nothing on the way'), r('Fired', 'Available ' + it.a + ' is below reorder point ' + it.rp + ''), r('Fired', it.u + ' units is over the 200-unit approval limit')],
        ai: 'This high-volume item is ' + (it.rp - it.a) + ' units below its reorder point with nothing on the way. Bringing it back to order-up-to needs ' + it.u + ' units, above the 200-unit limit, so a lead signs off.',
        rec: 'Approve ' + it.u + ' units for tomorrow’s delivery.', approve: 'Approve ' + it.u + ' units' };
      return { ...base, metrics: [m(String(it.a), 'Available'), m(String(it.rp), 'Reorder point'), m(String(it.inb), 'Held back', true), m('2', 'Products matched', true)],
        path: ['Store count · ' + it.a, 'Open order · ' + it.inb, 'Supplier code · 2 products', 'Master Data'],
        evidence: [count, { f: 'Store order', v: it.inb + ' approved 27 June', s: 'Decision history' }, { f: 'Supplier item code', v: 'Maps to SKUs 596 and 834 from 15 May', s: 'ERP item crosswalk' }, rp],
        rules: [r('Pass', 'Tonight’s count received'), r('Fired', 'Supplier item maps to more than one product on this date'), r('Held', 'The ' + it.inb + ' are not counted until the match is fixed')],
        ai: 'Since 15 May the supplier’s item code points to two of our products. The ' + it.inb + ' units on the way could be either one, so counting them here could leave the real item short.',
        rec: 'Confirm which product the supplier code belongs to and end-date the wrong mapping. The ' + it.inb + ' count as soon as it is fixed.' };
    };
    const picked = cases.find(x => x.key === st.picked) || cases[2];
    const base = 'display: flex; justify-content: flex-start; gap: 12px; padding: 10px 12px; border-radius: 8px; font-family: inherit; font-size: 14px; text-align: left; cursor: pointer; min-height: 44px; align-items: center; ';
    const queues = cases.map(x => ({ label: x.line, hint: x.hint, count: x.count, playing: x.key === picked.key && st.auto, pick: () => setState({ picked: x.key, sel: 0, auto: false, flip: !st.flip }),
      style: base + (x.key === picked.key ? 'background: #d4eedc; border: 0; border-left: 3px solid #13573b; color: #0c3f2a; font-weight: 600' : 'background: transparent; border: 0; border-left: 3px solid transparent; color: #10241b') }));
    const stepBase = 'display: inline-flex; align-items: center; border-radius: 8px; padding: 9px 14px; ';
    const list = items[picked.key], sel = Math.min(st.sel || 0, list.length - 1), it = list[sel];
    const shown = it.ex ? picked : gen(picked, it);
    const rowBase = 'display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 8px 10px; border-radius: 8px; font-family: inherit; text-align: left; cursor: pointer; min-height: 44px; ';
    const rows = list.map((x, i) => ({ name: 'Store ' + x.s + ' · SKU ' + x.i, fact: fact(picked.key, x), pick: () => setState({ sel: i, auto: false, flip: !st.flip }),
      style: rowBase + (i === sel ? 'background: #d4eedc; border: 1px solid #13573b; color: #0c3f2a' : 'background: #fff; border: 1px solid #e3ebe5; color: #10241b') }));
    const qi = cases.indexOf(picked);
    const c = { ...shown, step: 'Reason ' + (qi + 1) + ' of 6 · ' + picked.count + ' of 31 · ' + picked.label, rows, countLine: picked.count + ' ' + picked.line, path: shown.path.map((label, i) => ({ label, notFirst: i > 0,
      style: stepBase + (i === shown.path.length - 1 ? 'border: 1px solid #13573b; background: #d4eedc; color: #0c3f2a' : i === shown.path.length - 2 ? 'border: 1px solid #e8c77d; background: #fff8ea; color: #5c3a00' : 'border: 1px solid #b9d6c2; background: #fff; color: #10241b') })) };
    const full = !!st.full;
    const shadow = 'box-shadow: 0 30px 70px rgba(12, 63, 42, .22), 0 6px 16px rgba(0, 0, 0, .08); background: #fff; border: 1px solid #cfe3d6; border-radius: 14px; overflow: hidden; ';
    const win = full ? shadow + 'position: fixed; inset: 24px; z-index: 41; overflow: auto' : shadow;
    const panelStyle = 'flex: 999 1 460px; min-width: 0; padding: 22px 26px; display: flex; flex-direction: column; gap: 20px; animation: ' + (st.flip ? 'wbInA' : 'wbInB') + ' .45s ease-out';
    const advance = () => {
      if (!st.auto) return;
      const next = TOUR_ORDER[(TOUR_ORDER.indexOf(st.picked) + 1) % TOUR_ORDER.length];
      setState({ picked: next, sel: 0, flip: !st.flip });
    };
    return { advance, queues, c, full, win, panelStyle, autoLabel: st.auto ? '❚❚ Pause tour' : '▶ Play tour', toggleAuto: () => setState({ auto: !st.auto }), hoverOn: () => { hoverRef.current = true; }, hoverOff: () => { hoverRef.current = false; }, toggleLabel: full ? 'Close ✕' : 'Full screen ↗', open: () => setState({ full: true }), close: () => setState({ full: false }), toggle: () => setState({ full: !full }) };
  
}

export default function UseCaseStockReplenishment() {
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const windowRef = useRef(null);
  const [tick, setTick] = useState(0);
  const view = useWorkbench(hoverRef, visibleRef);
  const { queues, c, full, win, panelStyle, hoverOn, hoverOff, toggleLabel, close, toggle } = view;

  // Tour: step to the next queue every few seconds while the workbench is on screen and not hovered.
  useEffect(() => {
    const timer = setInterval(() => {
      if (hoverRef.current || visibleRef.current === false) return;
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
    <div className="ucs">
<nav aria-label="Breadcrumb" style={css("font-size: 13px; color: #5b7064; display: flex; gap: 8px; flex-wrap: wrap")}><a href="#ar-cases" style={css("color: #5b7064; text-decoration: none")}>Use Cases</a><span aria-hidden="true">›</span><a href="#ar-cases" style={css("color: #5b7064; text-decoration: none")}>Inventory &amp; Supply</a><span aria-hidden="true">›</span><span aria-current="page" style={css("color: #10241b; font-weight: 600")}>Stock &amp; Replenishment</span></nav>


<section style={css("display: flex; flex-wrap: wrap; background: #f6f4ef; border-radius: 16px; overflow: hidden")}>
<div style={css("flex: 1 1 440px; padding: 34px 38px; display: flex; flex-direction: column; justify-content: center; gap: 16px")}>
<span style={css("align-self: flex-start; background: #d9efdf; color: #13573b; font-size: 12px; font-weight: 700; letter-spacing: .06em; border-radius: 999px; padding: 6px 14px")}>STOCK &amp; REPLENISHMENT</span>
<h1 style={css("font-size: 44px; line-height: 1.08; letter-spacing: -.02em; color: #0c3f2a")}>From Empty Shelf<br />to the Right Order</h1>
<p style={css("font-size: 19px; line-height: 1.45; color: #10241b; max-width: 600px")}>A nightly check on every store’s stock and replenishment order. Before an order is released, Accord confirms the stock position is real and the quantity fits your policy.</p>
<div style={css("display: flex; flex-wrap: wrap; gap: 8px")}><div style={css("flex: 1 1 150px; background: #fff; border: 1px solid #e3ddd0; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px")}><span style={css("display: flex; align-items: center; gap: 8px")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #13573b; color: #fff; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex: none")}>1</span><strong style={css("font-size: 14px; color: #0c3f2a")}>Confirm the stock</strong></span><span style={css("font-size: 13px; color: #3d5446")}>Counts, sales, open orders and stock in transit, reconciled.</span></div><div style={css("flex: 1 1 150px; background: #fff; border: 1px solid #e3ddd0; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px")}><span style={css("display: flex; align-items: center; gap: 8px")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #13573b; color: #fff; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex: none")}>2</span><strong style={css("font-size: 14px; color: #0c3f2a")}>Size the order</strong></span><span style={css("font-size: 13px; color: #3d5446")}>Against the store’s reorder point and order-up-to level.</span></div><div style={css("flex: 1 1 150px; background: #fff; border: 1px solid #e3ddd0; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px")}><span style={css("display: flex; align-items: center; gap: 8px")}><span style={css("width: 22px; height: 22px; border-radius: 50%; background: #13573b; color: #fff; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex: none")}>3</span><strong style={css("font-size: 14px; color: #0c3f2a")}>Release or escalate</strong></span><span style={css("font-size: 13px; color: #3d5446")}>Routine orders go out. Exceptions go to the team that can fix them.</span></div></div>
<p style={css("font-size: 16px; color: #3d5446; max-width: 600px")}>Without it, orders are built on missing counts, phantom stock and shipments that never arrive. You pay twice: lost sales on empty shelves, and cash tied up in stock you didn’t need.</p>
<div style={css("display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 14px; color: #0c3f2a; border-top: 1px solid #e3ddd0; border-bottom: 1px solid #e3ddd0; padding: 12px 0")}>
<span><strong style={css("font-size: 20px")}>400</strong> store products checked at the 28 June close</span><span><strong style={css("font-size: 20px")}>129</strong> orders released</span><span><strong style={css("font-size: 20px")}>31</strong> sent to a team</span>
</div>
<div style={css("display: flex; gap: 12px; flex-wrap: wrap; align-items: center")}>
<button type="button" data-request-demo style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; border: 0; cursor: pointer; font-family: inherit")}>Request a demo</button>
<button type="button" onClick={() => document.getElementById("ucs-cases")?.scrollIntoView({ behavior: "smooth" })} style={css("color: #13573b; padding: 13px 6px; text-decoration: none; font-weight: 600; font-size: 16px; background: transparent; border: 0; cursor: pointer; font-family: inherit")}>See the night’s orders ↓</button>
</div>
</div>
<img src={heroImg} alt="Store associate scanning an empty shelf" style={css("flex: 1 1 340px; min-width: 0; width: 100%; height: auto; min-height: 280px; align-self: stretch; object-fit: cover; object-position: 30% center; display: block")} />
</section>

<section style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px")}>
<div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 3h6v3H9z"/><path d="M7 4.5H5V21h14V4.5h-2"/><path d="m9 13.5 2 2 4-4"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>One true stock position</h3><p style={css("font-size: 14px; color: #3d5446")}>Counts, sales and open orders reconciled before any order is calculated.</p></div>
<div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/><path d="M5 5v14M19 5v14"/><path d="m9 8 6 8M15 8l-6 8"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>Phantom stock caught</h3><p style={css("font-size: 14px; color: #3d5446")}>Stock on file that isn’t selling is checked before anyone reorders against it.</p></div>
<div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 7h11v9H2z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>No duplicate orders</h3><p style={css("font-size: 14px; color: #3d5446")}>Stock already on the way is counted. Short shipments and late suppliers are flagged.</p></div>
<div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px")}><div style={css("width: 44px; height: 44px; border-radius: 12px; background: #e6f3ea; display: flex; align-items: center; justify-content: center")}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13573b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.5c2.8 0 5 1.6 5 4.5"/></svg></div><h3 style={css("font-size: 17px; color: #0c3f2a")}>Right team, right evidence</h3><p style={css("font-size: 14px; color: #3d5446")}>Exceptions reach the team that can fix them, with the reason and a recommended decision.</p></div>
</section>

<section id="ucs-cases" style={css("display: flex; flex-direction: column; gap: 10px")}>
{full && (<><div onClick={close} style={css("position: fixed; inset: 0; background: rgba(12, 32, 24, .6); z-index: 40")}></div></>)}
<div id="wb-window" ref={windowRef} onMouseEnter={hoverOn} onMouseLeave={hoverOff} style={css(win)}>
<div style={css("background: #11281f; padding: 14px 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px")}>
<span style={css("font-weight: 700; font-size: 18px; color: #d4eedc")}>Accord · Stock &amp; Replenishment</span>
<span style={css("display: flex; align-items: center; gap: 14px; font-size: 13px; color: #b9d6c2")}>
<span style={css("display: inline-flex; align-items: center; gap: 6px")}><span style={css("width: 8px; height: 8px; border-radius: 50%; background: #9fe3bd")}></span>Fri 28 Jun close</span>
<button type="button" onClick={toggle} style={css("background: transparent; border: 1px solid #3d5c4d; border-radius: 6px; padding: 5px 10px; font-family: inherit; font-size: 12px; color: #d4eedc; cursor: pointer")}>{toggleLabel}</button>
</span>
</div>
<div style={css("display: flex; flex-wrap: wrap; background: #fbfaf7")}>

<nav aria-label="Workbench queues" style={css("flex: 1 1 230px; max-width: 270px; border-right: 1px solid #e3ebe5; padding: 14px 12px; display: flex; flex-direction: column; gap: 4px; font-size: 14px")}>
<div style={css("padding: 4px 12px 10px; border-bottom: 1px solid #e3ebe5; margin-bottom: 6px")}>
<p style={css("font-size: 13px; color: #5b7064")}>Tonight Accord checked</p>
<p style={css("font-size: 20px; font-weight: 700; color: #0c3f2a")}>400 store SKUs</p>
<div style={css("display: flex; height: 8px; border-radius: 4px; overflow: hidden; margin: 8px 0 6px")}><span style={css("flex: 31; background: #d99a2b")}></span><span style={css("flex: 369; background: #9cc5ad")}></span></div>
<p style={css("font-size: 12px; color: #3d5446")}><strong style={css("color: #5c3a00")}>31 need your team</strong> · 369 routine, within policy</p>
</div>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064; padding: 4px 12px; display: flex; justify-content: space-between; align-items: center")}><span>THE 31, BY REASON</span></p>
{(queues).map((q, i_q) => (<React.Fragment key={i_q}>
<button type="button" onClick={q.pick} style={css(q.style)}><strong style={css("font-size: 24px; line-height: 1; min-width: 30px; color: #0c3f2a")}>{q.count}</strong><span style={css("flex: 1; display: flex; flex-direction: column; gap: 2px")}><span>{q.label}</span><span style={css("font-size: 12px; font-weight: 400; color: #5b7064")}>{q.hint}</span>{q.playing && (<><span style={css("display: block; height: 3px; background: #cfe3d6; border-radius: 2px; margin-top: 4px; overflow: hidden")}><span style={css("display: block; height: 100%; background: #13573b; animation: wbFill 6s linear forwards")}></span></span></>)}</span></button>
</React.Fragment>))}
<p style={css("font-size: 13px; color: #5b7064; padding: 12px 12px 0; border-top: 1px solid #e3ebe5; margin-top: 8px")}>Routine, within policy · 369<br /><span style={css("font-size: 12px")}>129 orders released · 240 nothing to do</span></p>
</nav>

<div style={css(panelStyle)}>
<div style={css("display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 10px; background: #f1f6f2; border: 1px solid #e3ebe5")}>
<p style={css("font-size: 15px; color: #0c3f2a; font-weight: 600")}>{c.countLine} <span style={css("font-weight: 400; color: #5b7064; font-size: 13px")}>· pick one to open it</span></p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 6px")}>
{(c.rows).map((row, i_row) => (<React.Fragment key={i_row}>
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

<div style={css("display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px")}>
{(c.metrics).map((m, i_m) => (<React.Fragment key={i_m}>
<div style={css(m.box)}><p style={css(m.num)}>{m.v}</p><p style={css(m.lab)}>{m.l}</p></div>
</React.Fragment>))}
</div>

<div style={css("display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>HOW ACCORD GOT HERE</p>
<div style={css("display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 14px; font-weight: 600")}>
{(c.path).map((step, i_step) => (<React.Fragment key={i_step}>
{step.notFirst && (<><span aria-hidden="true" style={css("color: #5b7064")}>→</span></>)}
<span style={css(step.style)}>{step.label}</span>
</React.Fragment>))}
</div>
</div>

<div style={css("display: flex; flex-wrap: wrap; gap: 18px")}>
<div style={css("flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>EVIDENCE</p>
<div style={css("overflow-x: auto")}><table style={css("width: 100%; border-collapse: collapse; font-size: 13px")}>
<thead><tr style={css("text-align: left; color: #5b7064")}><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Fact</th><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Value</th><th style={css("padding: 6px 8px; border-bottom: 1px solid #cfe3d6")}>Source</th></tr></thead>
<tbody>
{(c.evidence).map((e, i_e) => (<React.Fragment key={i_e}>
<tr><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5")}>{e.f}</td><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5")}>{e.v}</td><td style={css("padding: 6px 8px; border-bottom: 1px solid #e3ebe5")}>{e.s}</td></tr>
</React.Fragment>))}
</tbody></table></div>
</div>
<div style={css("flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 8px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #5b7064")}>RULES CHECKED</p>
<div style={css("display: flex; flex-direction: column; gap: 7px; font-size: 14px")}>
{(c.rules).map((r, i_r) => (<React.Fragment key={i_r}>
<p><span style={css(r.style)}>{r.status}</span> · {r.text}</p>
</React.Fragment>))}
</div>
</div>
</div>

<div style={css("background: #eef7f1; border: 1px solid #cfe3d6; border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #13573b")}>AI EXPLANATION</p>
<p style={css("font-size: 15px")}>{c.ai}</p>
</div>

<div style={css("border: 1px solid #13573b; border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px")}>
<p style={css("font-size: 12px; font-weight: 700; letter-spacing: .06em; color: #13573b")}>RECOMMENDED DECISION</p>
<p style={css("font-size: 16px; font-weight: 600; color: #0c3f2a")}>{c.rec}</p>
</div>

<div style={css("display: flex; flex-direction: column; gap: 8px")}>
<label htmlFor="ucs-review-notes" style={css("font-size: 13px; font-weight: 600")}>Review notes</label>
<textarea id="ucs-review-notes" style={css("min-height: 60px; border: 1px solid #cfe3d6; border-radius: 8px; padding: 8px 10px; font-family: inherit; font-size: 14px")} placeholder="Why you approve, deny or escalate"></textarea>
<div style={css("display: flex; gap: 10px; flex-wrap: wrap")}>
<button type="button" style={css("background: #13573b; color: #fff; border: 0; border-radius: 8px; padding: 11px 18px; font-family: inherit; font-weight: 600; min-height: 44px")}>{c.approve}</button>
<button type="button" style={css("background: #fff; color: #10241b; border: 1px solid #b9d6c2; border-radius: 8px; padding: 11px 18px; font-family: inherit; min-height: 44px")}>{c.deny}</button>
<button type="button" style={css("background: #fff; color: #10241b; border: 1px solid #b9d6c2; border-radius: 8px; padding: 11px 18px; font-family: inherit; min-height: 44px")}>{c.escalate}</button>
</div>
<p style={css("font-size: 12px; color: #5b7064")}>Your decision and notes are saved with the evidence and the rules checked. {c.followup}</p>
</div>
</div>
</div>
</div>
</section>


<ProofBar id="stock" />

<section style={css("background: #0c3f2a; color: #fff; border-radius: 14px; padding: 26px 28px; display: flex; flex-direction: column; gap: 16px; margin-top: 18px")}>
<div style={css("display: flex; flex-direction: column; gap: 4px")}><h2 style={css("font-size: 24px")}>What the checks caught</h2><p style={css("font-size: 13px; color: #cfe3d6")}>Measured in a simulated pilot: 10 stores, 40 fresh products, three nightly runs, with known problems planted and every decision scored.</p></div>
<div style={css("display: flex; flex-wrap: wrap; gap: 18px")}>
<div style={css("flex: 1 1 200px; border-top: 2px solid #9fe3bd; padding-top: 10px")}><p style={css("font-size: 32px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>37</p><p style={css("font-size: 14px; color: #cfe3d6")}>duplicate orders stopped: the stock was already on its way</p></div>
<div style={css("flex: 1 1 200px; border-top: 2px solid #9fe3bd; padding-top: 10px")}><p style={css("font-size: 32px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>71 of 71</p><p style={css("font-size: 14px; color: #cfe3d6")}>known count and supply problems caught, with no false alarms</p></div>
<div style={css("flex: 1 1 200px; border-top: 2px solid #9fe3bd; padding-top: 10px")}><p style={css("font-size: 32px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>1,100 of 1,200</p><p style={css("font-size: 14px; color: #cfe3d6")}>decisions were routine, within policy; the other 100 went to the right team with evidence</p></div>
<div style={css("flex: 1 1 200px; border-top: 2px solid #9fe3bd; padding-top: 10px")}><p style={css("font-size: 32px; font-weight: 700; color: #9fe3bd; line-height: 1.1")}>1,200 of 1,200</p><p style={css("font-size: 14px; color: #cfe3d6")}>decisions traced to source data, rule version and approver</p></div>
</div>
</section>

<section style={css("display: flex; flex-direction: column; gap: 16px; margin-top: 18px")}>
<div style={css("display: flex; flex-direction: column; gap: 6px; max-width: 820px")}>
<h2 style={css("font-size: 30px; line-height: 1.15; color: #0c3f2a")}>How Accord turns disconnected data into decisions you can trust</h2>
<p style={css("font-size: 16px; color: #3d5446")}>Store operations, the DC, procurement and planning each see a different slice of the same problem. Accord puts every team on one set of data and one workbench. Each team adds its part to a shared decision, and every step is tracked, so you can see how the final decision was reached, by whom, and on what evidence.</p>
</div>
<div style={css("overflow-x: auto")}>
<div style={css("min-width: 900px; display: grid; grid-template-columns: minmax(135px, 1fr) 16px minmax(135px, 1fr) 16px minmax(135px, 1fr) 16px minmax(135px, 1fr) 16px minmax(135px, 1fr) 16px minmax(135px, 1fr);")}>
<div style={css("grid-row: 2; min-width: 0; border-radius: 14px 0 0 14px; background: #f6f4ef; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px")}><p style={css("font-size: 14px; font-weight: 700; color: #0c3f2a; text-align: center")}>Your systems</p><p style={css("font-size: 12px; color: #5b7064; text-align: center; min-height: 32px")}>Disconnected. Each holds part of the story.</p><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Store inventory</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Counts, sales</span></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>ERP</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Orders, DC allocations</span></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Supplier portal</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Shipment status</span></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Item master</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Product codes</span></div><div style={css("background: #fff; border: 1px solid #e3ebe5; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Planning</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Reorder points, targets</span></div></div><div aria-hidden="true" style={css("grid-row: 2; display: flex; align-items: center; justify-content: center; color: #3f9a70; font-size: 18px; background: inherit")}>→</div><div style={css("grid-row: 2; min-width: 0; background: #eef5f0; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px")}><p style={css("font-size: 14px; font-weight: 700; color: #0c3f2a; text-align: center")}>Accord Ontology Studio</p><p style={css("font-size: 12px; color: #5b7064; text-align: center; min-height: 32px")}>AI-assisted. One shared meaning for every system.</p><div style={css("display: grid; grid-template-columns: 1fr 1fr; gap: 6px")}><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 7px 4px; font-size: 12px; font-weight: 600; text-align: center; color: #0c3f2a")}>Store</div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 7px 4px; font-size: 12px; font-weight: 600; text-align: center; color: #0c3f2a")}>Product</div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 7px 4px; font-size: 12px; font-weight: 600; text-align: center; color: #0c3f2a")}>Stock</div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 7px 4px; font-size: 12px; font-weight: 600; text-align: center; color: #0c3f2a")}>Order</div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 7px 4px; font-size: 12px; font-weight: 600; text-align: center; color: #0c3f2a")}>Shipment</div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 7px 4px; font-size: 12px; font-weight: 600; text-align: center; color: #0c3f2a")}>Supplier</div></div><p style={css("font-size: 12px; color: #3d5446; background: #fff; border-radius: 8px; padding: 8px 10px")}>AI drafts how each system maps in. Your team reviews and certifies it.</p></div><div aria-hidden="true" style={css("grid-row: 2; display: flex; align-items: center; justify-content: center; color: #3f9a70; font-size: 18px; background: inherit")}>→</div><div style={css("grid-row: 2; min-width: 0; background: #e4f1e8; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px")}><p style={css("font-size: 14px; font-weight: 700; color: #0c3f2a; text-align: center")}>Your rules and policies</p><p style={css("font-size: 12px; color: #5b7064; text-align: center; min-height: 32px")}>Stored as business objects, versioned.</p><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Rules</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Reorder point, order-up-to, 200-unit approval limit</span></div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Policies</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Counts on time, supplier update within 12 h</span></div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Evidence</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>What must be true before an order goes out</span></div></div><div aria-hidden="true" style={css("grid-row: 2; display: flex; align-items: center; justify-content: center; color: #3f9a70; font-size: 18px; background: inherit")}>→</div><div style={css("grid-row: 2; min-width: 0; background: #d6ebdd; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px")}><p style={css("font-size: 14px; font-weight: 700; color: #0c3f2a; text-align: center")}>Decision pipeline</p><p style={css("font-size: 12px; color: #5b7064; text-align: center; min-height: 32px")}>Real-time or batch, on your schedule.</p><div style={css("flex: 1; background: #13573b; color: #fff; border-radius: 10px; padding: 14px 12px; display: flex; flex-direction: column; gap: 10px; justify-content: center")}><div style={css("display: flex; gap: 8px; align-items: flex-start")}><span style={css("flex: 0 0 20px; height: 20px; border-radius: 50%; background: #9fe3bd; color: #0c3f2a; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>1</span><p style={css("font-size: 13px; color: #e6f3ea; line-height: 1.3")}>Raw data mapped to the shared meaning</p></div><div style={css("display: flex; gap: 8px; align-items: flex-start")}><span style={css("flex: 0 0 20px; height: 20px; border-radius: 50%; background: #9fe3bd; color: #0c3f2a; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>2</span><p style={css("font-size: 13px; color: #e6f3ea; line-height: 1.3")}>Evidence gathered for each decision</p></div><div style={css("display: flex; gap: 8px; align-items: flex-start")}><span style={css("flex: 0 0 20px; height: 20px; border-radius: 50%; background: #9fe3bd; color: #0c3f2a; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>3</span><p style={css("font-size: 13px; color: #e6f3ea; line-height: 1.3")}>Rules and policies applied</p></div><div style={css("display: flex; gap: 8px; align-items: flex-start")}><span style={css("flex: 0 0 20px; height: 20px; border-radius: 50%; background: #9fe3bd; color: #0c3f2a; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>4</span><p style={css("font-size: 13px; color: #e6f3ea; line-height: 1.3")}>Limits and boundaries checked</p></div><div style={css("display: flex; gap: 8px; align-items: flex-start")}><span style={css("flex: 0 0 20px; height: 20px; border-radius: 50%; background: #9fe3bd; color: #0c3f2a; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>5</span><p style={css("font-size: 13px; color: #e6f3ea; line-height: 1.3")}>Decision recommended, with its trail</p></div></div></div><div aria-hidden="true" style={css("grid-row: 2; display: flex; align-items: center; justify-content: center; color: #3f9a70; font-size: 18px; background: inherit")}>→</div><div style={css("grid-row: 2; min-width: 0; background: #c7e3d0; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px")}><p style={css("font-size: 14px; font-weight: 700; color: #0c3f2a; text-align: center")}>Decision recommended</p><p style={css("font-size: 12px; color: #5b7064; text-align: center; min-height: 32px")}>Clean ones released, the rest routed.</p><div style={css("background: #fff; border: 1px solid #13573b; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Order released</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Within your approved limits</span></div><div style={css("background: #fff; border: 1px solid #b9d6c2; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Monitor</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Stock already on the way</span></div><div style={css("background: #fff8ea; border: 1px solid #e8c77d; border-radius: 8px; padding: 8px 10px; font-size: 13px; line-height: 1.3")}><strong style={css("color: #10241b")}>Routed to a team</strong><br /><span style={css("font-size: 12px; color: #5b7064")}>Store Ops, DC, Procurement, Master Data, Lead</span></div></div><div aria-hidden="true" style={css("grid-row: 2; display: flex; align-items: center; justify-content: center; color: #3f9a70; font-size: 18px; background: inherit")}>→</div><div style={css("grid-row: 2; min-width: 0; border-radius: 0 14px 14px 0; background: #b6dbc3; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px")}><p style={css("font-size: 14px; font-weight: 700; color: #0c3f2a; text-align: center")}>Traceable</p><p style={css("font-size: 12px; color: #5b7064; text-align: center; min-height: 32px")}>Every decision explains itself.</p><div style={css("background: #0c3f2a; color: #fff; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 6px; font-size: 12px")}><p>Source record</p><p style={css("color: #9fe3bd; font-weight: 700")}>↓</p><p>Shared meaning</p><p style={css("color: #9fe3bd; font-weight: 700")}>↓</p><p>Rule and policy version</p><p style={css("color: #9fe3bd; font-weight: 700")}>↓</p><p>Recommendation</p><p style={css("color: #9fe3bd; font-weight: 700")}>↓</p><p>Who approved, and why</p></div></div>
</div>
</div>
</section>



<section style={css("display: flex; flex-direction: column; gap: 4px; margin-top: 18px")}>
<h2 style={css("font-size: 26px; color: #0c3f2a; margin-bottom: 8px")}>Questions buyers ask</h2>
<details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Why can’t our dashboards solve this?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Dashboards tell you what happened and help you explore why. Deciding what to do about it takes a connected decision system. Accord connects the evidence across your systems, checks the options against your approved policies, recommends the next step and routes it to the person who decides.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Does it replace our replenishment engine?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>No. Your engine keeps calculating orders. Accord checks what goes into it and what comes out, before anything is released.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>What data do you need?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Store stock counts and sales, open orders and DC allocations from your ERP, supplier shipment updates, your item master, and your replenishment settings such as reorder points. One week is enough to see your own exceptions.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>When does Accord start making decisions?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Once your systems are configured: sources certified, the ontology finalised, and your rules, policies and regulations approved. From then on Accord recommends each decision with its evidence, and your people review and decide the ones assigned to them.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Who approves what?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>You do. You set the limits, such as the order size that needs a lead’s sign-off, and which team owns each kind of exception. Orders within limits go out; the rest wait in that team’s queue.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Do we have to replace our systems?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>No. Your ERP, store and supplier systems keep running. Accord reads from them and gives their data one shared meaning.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Can it connect to our ordering or B2B systems?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Accord helps your team make each decision with the evidence behind it. We work with your architects on how approved decisions flow into your external systems, such as your ERP, supplier portals or B2B ordering.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>Can Accord run in our own environment?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>Accord Retail offers SaaS and Enterprise plans. The Enterprise plan can run in your own environment, natively in your cloud or on-premises. Contact sales for details.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>What does the AI do, and can we trust it?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>AI drafts how your systems map in and writes the plain-English explanation for each case. The decision itself comes from your rules and policies, and every case shows the evidence and the rules checked, so nothing is a black box.</p></details><details style={css("border-top: 1px solid #e3ebe5; padding: 14px 0")}><summary style={css("font-size: 17px; font-weight: 600; color: #0c3f2a; cursor: pointer")}>How do we start, and how fast will we see value?</summary><p style={css("font-size: 15px; color: #3d5446; margin-top: 8px; max-width: 820px")}>In a sandbox, not a big architecture project. We take a snapshot of your data and work in parallel with your architects and your business stakeholders: on the pain point that matters most, showing value on representative data while the design is finalised. Our forward-deployed approach starts from the end goal, then hardens and integrates the system step by step once the business sees the value.</p></details>
</section>

<section style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; background: #f6f4ef; border-radius: 14px; padding: 24px 28px; margin-top: 18px")}>
<div style={css("display: flex; flex-direction: column; gap: 4px")}>
<h2 style={css("font-size: 24px; color: #0c3f2a")}>See your own exceptions, not ours.</h2>
<p style={css("font-size: 16px; color: #3d5446")}>Bring one week of stock, order and supplier data. We'll show you what Accord would have caught.</p>
</div>
<button type="button" data-request-demo style={css("background: #13573b; color: #fff; padding: 13px 22px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; border: 0; cursor: pointer")}>Request a demo</button>
</section>


    </div>
  );
}
