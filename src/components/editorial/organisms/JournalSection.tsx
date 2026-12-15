import { useState } from "react";
import { EditorialArticle } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

interface JournalSectionProps {
  articles: EditorialArticle[];
  copy: {
    sec3Kicker: string;
    sec3Title: string;
    sec3Hint: string;
    readMore: string;
    backJournal: string;
    tocHeading: string;
    viewAllBtn?: string;
  };
  onViewAll?: () => void;
}

export function JournalSection({
  articles,
  copy,
  onViewAll,
}: JournalSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [activeTocIdx, setActiveTocIdx] = useState(0);

  const current = openIdx !== null ? articles[openIdx] : null;

  return (
    <section id="sec-blog" className="ed-section">
      <SectionHeader
        kicker={copy.sec3Kicker}
        title={copy.sec3Title}
        hint={copy.sec3Hint}
        actionLabel={copy.viewAllBtn}
        onAction={onViewAll}
      />

      {current === null ? (
        <div className="ed-blog-grid">
          {articles.map((art, idx) => (
            <article
              key={art.title}
              className="ed-blog-card"
              onClick={() => {
                setOpenIdx(idx);
                setActiveTocIdx(0);
              }}
            >
              <div>
                <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
                  {art.meta}
                </span>
                <h3>{art.title}</h3>
                <p>{art.summary}</p>
              </div>
              <span className="font-editorial-mono">{copy.readMore}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="ed-article-reader">
          <div className="ed-article-body">
            <div className="ed-article-meta-bar">
              <EditorialButton variant="ghost" onClick={() => setOpenIdx(null)}>
                {copy.backJournal}
              </EditorialButton>
              <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
                {current.meta}
              </span>
            </div>
            <h3 className="ed-article-title">{current.title}</h3>
            <div className="ed-article-prose">
              {current.sections.map((sec) => (
                <div key={sec.id}>
                  <h4 id={sec.id}>{sec.heading}</h4>
                  <p>{sec.body}</p>
                  {sec.code && <pre className="ed-article-code">{sec.code}</pre>}
                </div>
              ))}
            </div>
          </div>

          <aside className="ed-article-toc">
            <div className="ed-toc-sticky">
              <span className="font-editorial-mono ed-toc-title">{copy.tocHeading}</span>
              <ul className="ed-toc-list">
                {current.sections.map((sec, i) => (
                  <li key={sec.id}>
                    <button
                      type="button"
                      className={`ed-toc-item ${activeTocIdx === i ? "active" : ""}`}
                      onClick={() => {
                        setActiveTocIdx(i);
                        document
                          .getElementById(sec.id)
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      <span className="font-editorial-mono ed-toc-num">0{i + 1}</span>
                      <span>{sec.heading.replace(/^\d+\.\s*/, "")}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
