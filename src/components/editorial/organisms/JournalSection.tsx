import { useState } from "react";
import { EditorialArticle } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

const DEFAULT_AUTHOR = "Emmanuel Krishnandito";
const DEFAULT_AUTHOR_ROLE = "IT Engineer & Developer";

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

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
          {articles.map((art, idx) => {
            const authorName = art.author ?? DEFAULT_AUTHOR;
            const initials = getAuthorInitials(authorName);
            return (
              <article
                key={art.title}
                className="ed-blog-card"
                onClick={() => {
                  setOpenIdx(idx);
                  setActiveTocIdx(0);
                }}
              >
                <div>
                  <div className="ed-card-author">
                    <span className="ed-author-avatar font-editorial-mono" aria-hidden="true">
                      {initials}
                    </span>
                    <div className="ed-card-author-info">
                      <span className="ed-card-author-name">{authorName}</span>
                      <span className="font-editorial-mono ed-card-meta">
                        {art.meta}
                      </span>
                    </div>
                  </div>
                  <h3>{art.title}</h3>
                  <p>{art.summary}</p>
                </div>
                <span className="font-editorial-mono">{copy.readMore}</span>
              </article>
            );
          })}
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

            {(() => {
              const authorName = current.author ?? DEFAULT_AUTHOR;
              const authorRole = current.authorRole ?? DEFAULT_AUTHOR_ROLE;
              const initials = getAuthorInitials(authorName);
              return (
                <div className="ed-article-byline">
                  <span className="ed-author-avatar ed-author-avatar--md font-editorial-mono" aria-hidden="true">
                    {initials}
                  </span>
                  <div className="ed-byline-text">
                    <div className="ed-byline-name-row">
                      <span className="ed-byline-name">{authorName}</span>
                      <span className="ed-byline-sep" aria-hidden="true">·</span>
                      <span className="font-editorial-mono ed-byline-role">{authorRole}</span>
                    </div>
                    <span className="font-editorial-mono ed-byline-meta">{current.meta}</span>
                  </div>
                </div>
              );
            })()}

            <div className="ed-article-prose">
              {current.sections.map((sec) => (
                <div key={sec.id}>
                  <h4 id={sec.id}>{sec.heading}</h4>
                  <p>{sec.body}</p>
                  {sec.code && <pre className="ed-article-code">{sec.code}</pre>}
                </div>
              ))}
            </div>

            {(() => {
              const authorName = current.author ?? DEFAULT_AUTHOR;
              const authorRole = current.authorRole ?? DEFAULT_AUTHOR_ROLE;
              const initials = getAuthorInitials(authorName);
              return (
                <div className="ed-author-footer">
                  <span className="ed-author-avatar ed-author-avatar--lg font-editorial-mono" aria-hidden="true">
                    {initials}
                  </span>
                  <div className="ed-author-footer-info">
                    <span className="font-editorial-mono ed-author-footer-kicker">
                      WRITTEN BY
                    </span>
                    <div className="ed-author-footer-name">{authorName}</div>
                    <p className="ed-author-footer-bio">{authorRole}</p>
                  </div>
                </div>
              );
            })()}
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
