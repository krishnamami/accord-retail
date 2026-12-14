import { BASIS, DATASET, KIND, PROOF } from "./proof-data.js";
import ImpactEstimator from "./ImpactEstimator.jsx";

// Headline numbers for a use case, each labelled with the data it rests on. Details: /docs/how-we-test#<id>.
export function BasisChip({ basis }) {
  const b = BASIS[basis];
  return <span className={"ar-impact-chip is-" + basis} title={b.desc}>{b.label}</span>;
}

export default function ProofBar({ id, title = "What it added up to", intro }) {
  const p = PROOF[id];
  return (
    <section className="ar-impact" aria-label={title + ": " + p.name}>
      <h2 className="ar-impact-title">{title}</h2>
      <p className="ar-impact-scope">{intro || p.scope}</p>
      <div className="ar-impact-grid">
        {p.items.map((x) => (
          <div className="ar-impact-item" key={x.l}>
            <p className="ar-impact-kind">{KIND[x.kind]}</p>
            <p className="ar-impact-value">{x.v}</p>
            <p className="ar-impact-label">{x.l}</p>
            {x.vs && <p className="ar-impact-vs">{x.vs}</p>}
            <BasisChip basis={x.basis} />
          </div>
        ))}
      </div>
      {(id === "forecast" || id === "markdown") && <ImpactEstimator id={id} />}
      <p className="ar-impact-source">
        Sales: <a href={DATASET.url} target="_blank" rel="noreferrer">{DATASET.name}</a>, a public dataset ({DATASET.license}).
        Orders, stock positions and prices are simulated, so dollar figures show scale, not your savings. <a href={"/docs/how-we-test#" + id}>How we test →</a>
      </p>
    </section>
  );
}
