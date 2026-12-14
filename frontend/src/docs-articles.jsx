import { BASIS, DATASET, PROOF } from "./proof-data.js";
import { BasisChip } from "./ProofBar.jsx";
import { IMPACT } from "./impact-data.js";

const pc = (x, d = 1) => (100 * x).toFixed(d) + "%";

export const articles = [
  {
    slug: "connecting-retail-systems",
    category: "Systems & Integrations",
    title: "Connecting Retail Systems to Accord",
    summary: "Follow an Oracle Retail example from a raw inventory record to an ontology object, then see how the same approach applies to other retail systems.",
    content: (
<>
  <p>A store falls below its reorder point. The planner finds an open purchase order for the same item, but the shipment is headed to a distribution center. Can the store count those units toward its shortage? That depends on whether stock is allocated to the store and when it can arrive.</p>
  <p>Accord Retail brings together the records behind that decision. Oracle Retail is our worked example. The same approach applies when merchandising, store inventory, purchasing, and shipment records come from different platforms.</p>
  <h2>1. Collect raw records from approved sources</h2>
  <p>In an Oracle Retail environment, Merchandising Foundation Cloud Service can provide item, supplier, location, and purchase order records. Store Inventory and Operations Cloud Service can contribute stock counts, transfers, and receipts. Warehouse, supplier, or carrier feeds can provide shipment details. If a PO is headed to a distribution center, a separate allocation or transfer record may be needed to link those units to the store.</p>
  <p><a href="https://docs.oracle.com/en/industries/retail/retail-merchandising-foundation-cloud/24.0.101.0/rmrsi/intro.htm">Oracle Merchandising and Store Inventory integration</a> · <a href="https://docs.oracle.com/en/industries/retail/retail-merchandising-foundation-cloud/latest/oriig/introduction.htm">Oracle Retail and WMS integration</a></p>
  <p>For discovery, the retailer shares metadata, a controlled sample of records, and the policies its planners use. An approved extract or warehouse view can be enough to start. For ongoing use, choose an approved feed or replica that provides the required records at the freshness the workflow needs. An authorized source owner reviews and certifies the sources in Source Studio.</p>
  <p><a href="https://docs.oracle.com/en/industries/retail/retail-integration-cloud/24.0.101.0/oriog/retail-integration-cloud-service-components.htm">Oracle Retail Integration Cloud Service</a> · <a href="https://docs.oracle.com/en/solutions/retail-das-on-oci/index.html">Oracle Retail Data Access Schema</a></p>
  <p>An illustrative inventory record for dish soap at Maple Crossing:</p>
  <pre><code>{JSON.stringify({ SNAPSHOT_ID: "INV-7842", STORE_ID: "CQ-S03", SKU: "DISH-SOAP-500", ON_HAND: 4, REORDER_POINT: 10, OBSERVED_AT: "2026-11-24T15:00:00Z" }, null, 2)}</code></pre>
  <p>This puts Maple Crossing six bottles below its reorder point at the time of the observation. That triggers a review of incoming supply.</p>
  <h2>2. Map source fields to retail business objects</h2>
  <p>Ontology Studio maps certified source records to shared objects such as Inventory Observation, Purchase Order Line, and Shipment. The mapping captures each field’s business meaning. On-hand and available-to-sell quantities can have different meanings under the retailer’s policies.</p>
  <table><thead><tr><th>Raw field</th><th>Ontology property</th></tr></thead><tbody>
    <tr><td><code>SNAPSHOT_ID</code></td><td><code>observation-identifier</code></td></tr>
    <tr><td><code>ON_HAND</code></td><td><code>on-hand-quantity</code></td></tr>
    <tr><td><code>REORDER_POINT</code></td><td><code>reorder-point</code></td></tr>
  </tbody></table>
  <p>The ontology also connects records. A shipment can refer to an order line and carry the same product as the store’s shortage. To count it, a planner still needs evidence that the shipment is destined or allocated to that store.</p>
  <h2>How those records support a recommendation</h2>
  <p>Accord uses those relationships to gather evidence and evaluate it against approved rules and policies. In the Maple Crossing walkthrough, four verified inbound bottles cover part of the six-unit gap, leaving two bottles to propose under the demo policy. The AI explanation shows which shipment counted and why. If verified supply cannot cover the gap and destination or arrival evidence is unresolved, Accord recommends investigating incoming supply.</p>
  <p>The Inventory Planner reviews the evidence and decides whether to approve the proposal. In a live deployment, the retailer’s ordering policy determines how the remaining need translates into an order quantity.</p>
</>
    )
  },
  {
    slug: "decision-governance",
    category: "Decision Governance",
    title: "How Accord Governs Retail Decisions",
    summary: "See who approves the evidence and rules, how teams test proposed changes, and how decisions are traced across departments.",
    content: (
<>
  <p>A retailer proposes tightening its policy for how recent a shipment update must be before incoming stock can count toward a shortage. Procurement wants to know which orders will need follow-up. Inventory Operations wants to know which stores will move from monitoring incoming stock to investigating it. Both teams need to see the impact before approving the change.</p>
  <h2>Who approves what?</h2>
  <table><thead><tr><th>Role</th><th>Responsibility</th></tr></thead><tbody>
    <tr><td>Source owner or authorized architect</td><td>Certifies the source and confirms what its records represent.</td></tr>
    <tr><td>Domain architect and subject matter expert</td><td>Review how certified records map to the ontology, including how products, stores, orders, and shipments relate.</td></tr>
    <tr><td>Business policy owner</td><td>Approves the workbench’s policies, rules, and conditions for human review.</td></tr>
    <tr><td>Decision owner</td><td>Reviews the recommendation and evidence, records the outcome and rationale, and hands the case to the next owner when needed.</td></tr>
  </tbody></table>
  <p>A certified shipment feed can still contain a stale update. The approved policy determines whether that update qualifies as evidence for a particular decision.</p>
  <h2>Model ownership and handoffs across departments</h2>
  <p>A buyer may verify a supplier’s shipment commitment, Receiving may confirm how many delivered units are usable, and the Inventory Planner decides whether to approve a replenishment proposal. Each person owns a specific decision in the shared workflow.</p>
  <p>The ontology defines who owns each decision and how it passes between teams. The workbench uses configured access controls to determine what each role can see, review, or approve. Recording outcomes and rationales gives the next person context for their decision.</p>
  <h2>Test a proposed rule change before approving it</h2>
  <p>Suppose Inventory Operations reduces the maximum age of a shipment update from 24 hours to 1 hour. An update that was two hours old at the time of the decision would qualify under the current rule and fail the proposed one.</p>
  <p>Where replay is supported, Accord evaluates the same captured evidence under both rule versions. If the excluded shipment was needed to cover the shortage, the recommendation could change from Monitor incoming stock to Investigate incoming supply. Procurement and Inventory Operations can review which cases would require additional work before the rule is approved.</p>
  <h2>Trace the evidence and the decision</h2>
  <p><strong>Evidence lineage</strong> shows the source records, observation times, qualifying evidence, and approved rule version. <strong>Decision lineage</strong> shows which earlier decisions the recommendation relied on, who owned each step, and what action and rationale were recorded.</p>
  <p>Delivery Studio lets reviewers follow a recommendation back to its evidence and related decisions across workbenches. The AI explanation summarizes why Accord made the recommendation. The linked records and rules let the reviewer check it, and the recorded human decision shows who acted and why.</p>
</>
    )
  },
  {
    slug: "enterprise-security",
    category: "Enterprise Security",
    title: "Enterprise Security Architecture",
    summary: "Understand tenant boundaries, role-based access, and how responsibilities are divided between SaaS and Enterprise deployments.",
    content: (
<>
  <p>Retail decisions bring together commercial data from stores, warehouses, suppliers, and procurement systems. An inventory planner may need to see what is allocated to a store and when it will arrive. A buyer investigating the same shortage may also need supplier commitments and purchase order details.</p>
  <h2>Tenant isolation and access within a retailer</h2>
  <p>Accord Retail’s SaaS architecture is designed to scope source records, decision evidence, and workbench history to each retailer’s tenant. Within a tenant, configured permissions determine what users can view or approve. The deployment security review covers these controls in both the workbench and Delivery Studio, including when users follow evidence across workbenches.</p>
  <p>The ontology describes decision ownership and handoffs. Configured access controls govern who can view evidence, edit rules, run a workbench, or approve a recommendation. A handoff identifies the next decision owner; the recipient’s permissions determine which records they can access.</p>
  <h2>Least-privilege access and credentials</h2>
  <p>Source access is scoped to the workflow. An approved export or read-only view may provide the stock, order, and shipment records needed for a replenishment pilot. Source certification, recommendation review, policy changes, and administration are separate responsibilities. Credential management and rotation responsibilities are agreed during deployment.</p>
  <h2>What data does AI see?</h2>
  <p>Discovery starts with metadata, controlled sample records, and workflow requirements. A live workbench uses the approved feeds and fields needed for its decision. A replenishment explanation may need the order line, destination, quantity, shipment status, and ETA. The approved rules determine which evidence qualifies. AI helps explain the recommendation so the decision owner can review it.</p>
  <h2>SaaS and Enterprise deployment responsibilities</h2>
  <table><thead><tr><th>Area</th><th>SaaS Offering</th><th>Enterprise on-premises option</th></tr></thead><tbody>
    <tr><td>Environment</td><td>Accord operates the hosted application.</td><td>The parties agree on who operates each part of the retailer-hosted environment.</td></tr>
    <tr><td>Identity and permissions</td><td>The retailer approves user access and role scope.</td><td>Identity integration and role administration are agreed for the deployment.</td></tr>
    <tr><td>Source connections</td><td>The retailer approves what data can be accessed and how it is shared.</td><td>Network access, credentials, and integration placement are agreed during setup.</td></tr>
    <tr><td>Operations</td><td>Hosting controls, credential handling, backups, and incident responsibilities are documented for the service.</td><td>The deployment plan assigns responsibility for network controls, secrets, storage protection, backups, monitoring, and incident response.</td></tr>
  </tbody></table>
  <h2>Traceability supports review and investigation</h2>
  <p>Evidence lineage links the recommendation to its source records and approved rule. Decision lineage shows who owned each step, what they decided, and how it informed the next action. During security review, the retailer and Accord can confirm the applicable controls, retention, and operational responsibilities for the chosen deployment.</p>
</>
    )
  },
  {
    slug: "how-we-test",
    category: "Methodology",
    title: "How We Test: Where Every Number Comes From",
    summary: "Each use-case page shows headline numbers from a preview run. This page says which data each one rests on, how it was measured, and what it does not prove.",
    content: (
<>
  <p>We don’t publish any retailer’s data. Every workbench is tested on a public sales dataset that anyone can download, plus simulated records where no public source exists: purchase orders, store stock positions, supplier messages, prices and policies. Each headline number carries one of three labels so you can tell which is which.</p>
  <table><thead><tr><th>Label</th><th>What it means</th></tr></thead><tbody>
    {Object.keys(BASIS).map((k) => <tr key={k}><td><BasisChip basis={k} /></td><td>{BASIS[k].desc}</td></tr>)}
  </tbody></table>
  <h2>The public dataset</h2>
  <p><a href={DATASET.url}>{DATASET.name}</a>, published by {DATASET.by} on Hugging Face under {DATASET.license} (<a href={DATASET.paper}>paper on arXiv</a>): {DATASET.scale}. Our preview runs use {DATASET.used}. The in-stock flags matter: when a shelf was empty, sales understate demand, so we estimate the missing hours from the same product’s in-stock hours before scoring any decision.</p>
  <h2>How a run is measured</h2>
  <p>Each night’s check runs at 22:00 store time and sees only the records that had arrived by then. Its decisions are stored, then replayed against what the sales data shows happened next. A run uses fixed inputs and a fixed seed, so the same inputs always produce the same decisions and the same numbers. Simulated records include planted problems with known answers, such as cancelled lines, miscounts and duplicate orders, so we can score whether each one was caught.</p>
  <h2>What these numbers do not prove</h2>
  <p>They show that the decision logic works on realistic data, not what it will save at your stores. Dollar figures use simulated prices and show scale only: stock that is tied up, written off or short is valued at cost, and lost or at-risk sales at shelf price. Planted problems are cleaner than real ones. A pilot replays your own recent weeks to produce the same numbers on your data; see <a href="/docs/planning-a-pilot">Planning an Accord Retail Pilot</a>.</p>
  <h2>Estimates for your chain</h2>
  <p>Two use cases offer an estimate: your own number multiplied by a rate measured in the preview run. We only do this where the result comes from real demand. Stock & Replenishment and PO & Shipment Exceptions are measured on problems we planted, and how often those happen is specific to your chain, so we don’t scale them.</p>
  <table><thead><tr><th>Use case</th><th>Formula</th><th>Measured against</th></tr></thead><tbody>
    <tr><td>Forecast Change Response</td><td>fresh sales delivered daily × {pc(IMPACT.forecast.rate.central, 2)} (nights ranged {pc(IMPACT.forecast.rate.low)}–{pc(IMPACT.forecast.rate.high)}, {IMPACT.forecast.rate.nights} nights)</td><td>store splits fixed two to four days ahead, which lost {pc(IMPACT.forecast.rate.baseline_lost_share)} of demand; counts only re-splits released overnight, not ones Accord only suggests</td></tr>
    <tr><td>Markdown & Clearance Review</td><td>fresh write-offs at cost × {pc(IMPACT.markdown.rate.central)} (nights ranged {pc(IMPACT.markdown.rate.low)}–{pc(IMPACT.markdown.rate.high)}, {IMPACT.markdown.rate.nights} nights)</td><td>keeping the full price, each batch counted once; a fixed habit rule (30% off with 2 days left) lost margin on the same stock</td></tr>
  </tbody></table>
  {Object.entries(PROOF).map(([id, p]) => (
    <section key={id} id={id}>
      <h2>{p.name}</h2>
      <p>{p.scope}. <a href={p.href}>See the use case</a>.</p>
      <table><thead><tr><th>Number</th><th>What it measures</th><th>Rests on</th></tr></thead><tbody>
        {p.items.map((x) => <tr key={x.l}><td><strong>{x.v}</strong></td><td>{x.l}{x.vs && <><br /><em>{x.vs}</em></>}</td><td><BasisChip basis={x.basis} /></td></tr>)}
      </tbody></table>
    </section>
  ))}
</>
    )
  },
  {
    slug: "planning-a-pilot",
    category: "Implementation",
    title: "Planning an Accord Retail Pilot",
    summary: "Choose one retail decision, agree on the evidence and who owns it, and measure whether Accord improves the workflow before expanding.",
    content: (
<>
  <p>A useful pilot starts with a decision your team makes often enough to measure. Choose one that requires evidence from several systems, such as whether to replenish a store, escalate a late order, or release stock after inspection. Bring a representative case and identify the person responsible for making the call.</p>
  <h2>Choose one decision and define its scope</h2>
  <p>Write down the question the workbench should answer. For replenishment, ask whether verified inbound can cover the gap when stock falls below its reorder point. Agree on the stores, products, and period in scope. Include a case with clear evidence, one with a remaining gap, and one that requires investigation.</p>
  <h2>Agree on the evidence, rules, and decision owner</h2>
  <p>Identify which systems own the required records. Start with source metadata, a controlled sample, and the policy or requirements the team uses. Together, review and certify sources, validate how records match across systems, and certify the ontology for the workflow.</p>
  <p>The business policy owner approves which evidence qualifies and when human review is needed. If the decision crosses departments, agree on the handoff. Procurement may verify an inbound shipment before the Inventory Planner decides whether to approve more stock.</p>
  <h2>Measure the current workflow before running the pilot</h2>
  <table><thead><tr><th>Measure</th><th>How to use it</th></tr></thead><tbody>
    <tr><td>Time spent checking evidence</td><td>Measure time finding and verifying records separately from time waiting for a supplier or another team.</td></tr>
    <tr><td>Cases that need follow-up</td><td>Track how often planners need more information and why. A justified escalation is a valid outcome.</td></tr>
    <tr><td>Decision traceability</td><td>Check whether a reviewer can reconstruct the recommendation from the records, rule, and rationale.</td></tr>
    <tr><td>Planner agreement and overrides</td><td>Review why planners agree, decline, or override to identify changes needed in policy, evidence, or explanations.</td></tr>
  </tbody></table>
  <h2>Review the results with the people who make the decisions</h2>
  <p>Compare workbench recommendations with the team’s decisions on the same evidence. When they differ, review whether the policy was applied correctly, what evidence was available, and whether the planner used context the pilot hadn’t captured.</p>
  <p>End by deciding whether to expand the workflow, revise it and rerun the pilot, or stop. Record what improved, which exceptions still require manual work, and what needs to change before expanding.</p>
</>
    )
  }
];
