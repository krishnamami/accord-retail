import { useEffect } from "react";
import { articles } from "./docs-articles.jsx";
import "./docs.css";

export default function DocsPage({ slug }) {
  const article = articles.find(entry => entry.slug === slug);
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }, [slug]);

  return (
    <div className="retail-docs">
      <header className="docs-nav">
        <a href="/" className="docs-brand" aria-label="Accord Retail home"><span aria-hidden="true">A</span> accord</a>
        <nav aria-label="Main navigation">
          <a href="/#ar-cases">Use Cases</a>
          <a href="/#ar-pricing">Pricing</a>
          <a href="/docs" aria-current={slug ? undefined : "page"}>Docs</a>
          <a href="/">Blog</a>
        </nav>
      </header>
      <main>
        {slug ? (
          <article className="docs-article">
            <a href="/docs">Back to Docs</a>
            <header>
              {article && <p className="docs-category">{article.category}</p>}
              <h1>{article?.title ?? "Article unavailable"}</h1>
              {article && <p className="docs-summary">{article.summary}</p>}
            </header>
            {article?.content}
          </article>
        ) : (
          <>
            <section className="docs-intro">
              <p className="docs-category">Retail systems &amp; decision architecture</p>
              <h1>From retail source data to traceable decisions</h1>
              <p className="docs-summary">Technical guides for retail technology teams, inventory planners, and operations leaders. See how Accord connects existing systems, maps records to retail business objects, and gives teams the evidence behind a recommendation.</p>
            </section>
            <section className="docs-grid" aria-label="Documentation">
              {articles.map(entry => (
                <article className="docs-card" key={entry.slug}>
                  <p className="docs-category">{entry.category}</p>
                  <h2><a href={`/docs/${entry.slug}`}>{entry.title}</a></h2>
                  <p>{entry.summary}</p>
                  <a href={`/docs/${entry.slug}`} aria-label={`Read ${entry.title}`}>Read documentation</a>
                </article>
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
