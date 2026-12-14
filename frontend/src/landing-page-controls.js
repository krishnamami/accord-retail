// Landing page controls: switch between the landing page and the use-case views by URL hash, and wire the dialogs.
// Use cases that have their own URL; old hash links forward there.
const OWN_URL = { "#ar-cases-assortment": "/use-cases/assortment-exit-review" };

export function bindLandingPage(root, forced) {
  const controller = new AbortController();
  const { signal } = controller;
  if (!forced && OWN_URL[location.hash]) {
    location.replace(OWN_URL[location.hash]);
    return () => controller.abort();
  }
  if (forced) {
    // On a use case's own page, links to other parts of the site go back to the home page.
    root.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      event.preventDefault();
      if (hash === forced) window.scrollTo(0, 0);
      else location.assign(OWN_URL[hash] || "/" + hash);
    }, { signal });
  }

  const caseSection = root.querySelector("#ar-cases");
  const landing = root.querySelector("[data-landing]");
  const useCaseViews = {
    "#ar-cases": "[data-stock-usecase]",
    "#ar-cases-po": "[data-po-usecase]",
    "#ar-cases-markdown": "[data-markdown-usecase]",
    "#ar-cases-forecast": "[data-forecast-usecase]",
    "#ar-cases-assortment": "[data-assortment-usecase]",
  };
  function syncPage() {
    const current = forced || location.hash;
    const useCases = current in useCaseViews;
    caseSection.hidden = !useCases;
    landing.hidden = useCases;
    for (const [hash, selector] of Object.entries(useCaseViews)) {
      caseSection.querySelector(selector).hidden = useCases ? current !== hash : hash !== "#ar-cases";
    }
    if (useCases || location.hash === "#ar-home" || !location.hash) {
      if (location.hash && !forced) root.querySelector(".ar-nav").scrollIntoView();
      return;
    }
    const target = landing.querySelector(location.hash.replace(/[^#\w-]/g, ""));
    if (target) target.scrollIntoView();
  }
  window.addEventListener("hashchange", syncPage, { signal });
  syncPage();

  const dialog = root.querySelector("dialog.ar-dialog:not([data-demo-dialog])");
  const demo = root.querySelector("[data-demo-dialog]");
  for (const trigger of root.querySelectorAll("[data-request-demo]")) {
    trigger.onclick = () => {
      demo.querySelector("h2").textContent = trigger.textContent.trim().startsWith("Book") ? "Book a demo" : "Request a demo";
      demo.showModal();
    };
  }
  demo.addEventListener("close", () => {
    if (demo.returnValue === "preview") {
      dialog.querySelector("h2").textContent = "Demo request preview";
      dialog.querySelector("p").textContent = "Your demo request would be sent to Accord Retail.";
      dialog.showModal();
    }
    demo.returnValue = "";
    demo.querySelector("form").reset();
  }, { signal });
  for (const button of root.querySelectorAll("[data-preview]")) button.onclick = () => {
    dialog.querySelector("h2").textContent = button.dataset.preview;
    dialog.querySelector("p").textContent = "This page is planned for a later phase.";
    dialog.showModal();
  };

  return () => controller.abort();
}
