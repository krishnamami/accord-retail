import { useEffect, useRef, useState } from "react";
import "./landing-page.css";
import { bindLandingPage } from "./landing-page-controls";
import UseCaseStockReplenishment from "./UseCaseStockReplenishment.jsx";
import UseCasePOExceptions from "./UseCasePOExceptions.jsx";
import UseCaseMarkdown from "./UseCaseMarkdown.jsx";
import UseCaseForecastChange from "./UseCaseForecastChange.jsx";
import UseCaseAssortmentExit from "./UseCaseAssortmentExit.jsx";
import HomeV2 from "./HomeV2.jsx";


// The Use Cases menu: workbenches grouped by business area. Each link opens that workbench in the use-case view.
const USE_CASE_GROUPS = [
  {
    title: "Inventory & Supply",
    items: [
      { href: "#ar-cases", name: "Stock & Replenishment", blurb: "Check every replenishment order against stock, shipments and policy before it’s released." },
      { href: "#ar-cases-po", name: "PO & Shipment Exceptions", blurb: "Catch late, short and mismatched supplier shipments before they empty a store shelf." },
    ],
  },
  {
    title: "Merchandise & Supply Planning",
    items: [
      { href: "#ar-cases-forecast", name: "Forecast Change Response", status: "Preview", blurb: "When tonight’s forecast moves, re-split tomorrow’s deliveries between stores before the DC cuts off." },
      { href: "/use-cases/assortment-exit-review", name: "Assortment Exit Review", status: "Preview", blurb: "Tell slow sellers from empty shelves, and plan each exit with the teams it touches." },
    ],
  },
  {
    title: "Pricing & Promotions",
    items: [
      { href: "#ar-cases-markdown", name: "Markdown & Clearance Review", blurb: "Keep the price or mark down before stock expires, without selling what replenishment needs." },
    ],
  },
];

function UseCasesMenu() {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState(() => window.location.hash);
  const wrap = useRef(null);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    const onDown = (event) => { if (wrap.current && !wrap.current.contains(event.target)) setOpen(false); };
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  const current = hash.startsWith("#ar-cases");
  return (
    <div className="ar-menu" ref={wrap}>
      <button type="button" className="ar-menu-toggle cursor-interaction" aria-expanded={open} aria-controls="ar-use-case-menu"
        aria-current={current ? "page" : undefined} onClick={() => setOpen((v) => !v)}>
        Use Cases
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="ar-menu-chevron"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div className="ar-menu-panel" id="ar-use-case-menu">
          {USE_CASE_GROUPS.map((group) => (
            <div className="ar-menu-group" key={group.title}>
              <p className="ar-menu-title">{group.title.toUpperCase()}</p>
              {group.items.map((item) => {
                const body = <>
                  <span className="ar-menu-name">{item.name}{item.status && <> <span className="ar-menu-status">{item.status.toUpperCase()}</span></>}</span>
                  <span className="ar-menu-blurb">{item.blurb}</span>
                </>;
                // Items without a use-case page yet are listed but not linked.
                return item.href
                  ? <a key={item.href} href={item.href} className="ar-menu-item" aria-current={hash === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{body}</a>
                  : <div key={item.name} className="ar-menu-item is-design">{body}</div>;
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LandingPage({ useCase }) {
  const page = useRef(null);
  useEffect(() => bindLandingPage(page.current, useCase), [useCase]);
  const requestReplay = () => {
    const dialog = page.current?.querySelector("dialog.ar-dialog:not([data-demo-dialog])");
    if (!dialog) return;
    dialog.querySelector("h2").textContent = "Replay request preview";
    dialog.querySelector("p").textContent = "Your replay request would be sent to the Accord team. Nothing is sent from this preview.";
    dialog.showModal();
  };

  return (
    <main id="accord-retail-preview" ref={page}>
      <header className="ar-nav">
      <a className="ar-brand" href="#ar-home" aria-label="Accord Retail home"><span className="ar-mark" aria-hidden="true">A</span><strong>accord</strong></a>
      <nav aria-label="Main navigation"><UseCasesMenu /><a href="#ar-how">How it works</a><a href="#ar-offer">Replay &amp; pilot</a><a href="#ar-faq">FAQ</a><a href="/docs">Docs</a></nav>
      <div className="ar-nav-actions"><button type="button" className="ar-nav-login cursor-interaction" data-preview="Log in">Log in</button><a className="ar-nav-demo" href="#ar-offer">Start with a replay</a></div>
    </header>
      <HomeV2 onRequest={requestReplay} />
      <section className="ar-pad" id="ar-cases" aria-label="Use cases" hidden>
        <div className="ar-usecase-view">
          <div className="ar-stock-usecase" data-stock-usecase><UseCaseStockReplenishment /></div>
          <div className="ar-po-usecase" data-po-usecase hidden><UseCasePOExceptions /></div>
          <div className="ar-markdown-usecase" data-markdown-usecase hidden><UseCaseMarkdown /></div>
          <div className="ar-forecast-usecase" data-forecast-usecase hidden><UseCaseForecastChange /></div>
          <div className="ar-assortment-usecase" data-assortment-usecase hidden><UseCaseAssortmentExit /></div>
        </div>
      </section>
    
    <footer className="ar-pad ar-site-footer">
      <div>
        <a className="ar-brand" href="#ar-home" aria-label="Accord Retail home"><span className="ar-mark" aria-hidden="true">A</span><strong>accord</strong></a>
        <p>Retail decisions your teams share. Accord connects evidence across your systems, applies your approved policies, and carries each decision to the next team.</p>
      </div>
      <nav aria-label="Inventory and supply"><h3>Inventory &amp; Supply</h3><a href="#ar-cases">Stock &amp; Replenishment</a><a href="#ar-cases-po">PO &amp; Shipment Exceptions</a></nav>
      <nav aria-label="Merchandise and supply planning"><h3>Merchandise &amp; Supply Planning</h3><a href="#ar-cases-forecast">Forecast Change Response</a><a href="/use-cases/assortment-exit-review">Assortment Exit Review</a></nav>
      <nav aria-label="Pricing and promotions"><h3>Pricing &amp; Promotions</h3><a href="#ar-cases-markdown">Markdown &amp; Clearance Review</a></nav>
      <nav aria-label="Resources"><h3>Resources</h3><a href="#ar-how">How it works</a><a href="/docs">Docs</a><a href="#ar-faq">FAQ</a></nav>
      <nav aria-label="Company"><h3>Company</h3><a href="#ar-offer">Contact</a><a href="#ar-offer">Request a replay</a><button type="button" className="ar-footer-link" data-preview="Privacy">Privacy</button><button type="button" className="ar-footer-link" data-preview="Terms">Terms</button></nav>
    </footer>
      <dialog className="ar-dialog"><form method="dialog"><h2>Page preview</h2><p>This page is planned for a later phase.</p><button className="ar-outline cursor-interaction" type="submit">Back to Accord Retail</button></form></dialog>
      <dialog className="ar-dialog" aria-labelledby="ar-demo-title" data-demo-dialog>
        <form method="dialog">
          <h2 id="ar-demo-title">Request a demo</h2>
          <label>Name <input type="text" autoComplete="name" required /></label>
          <label>Work email <input type="email" autoComplete="email" required /></label>
          <label>Company <input type="text" autoComplete="organization" required /></label>
          <p>Preview form. Entries stay in this preview.</p>
          <div className="ar-form-actions"><button type="submit" value="cancel" formNoValidate>Cancel</button> <button className="ar-primary" type="submit" value="preview">Preview request</button></div>
        </form>
      </dialog>
    
    </main>
  );
}
