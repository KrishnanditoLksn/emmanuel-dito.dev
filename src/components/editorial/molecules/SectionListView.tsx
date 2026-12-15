import { EditorialButton } from "../atoms/EditorialButton";

export interface ArchiveListRow {
  id: string;
  tag: string;
  title: string;
  subtitle?: string;
  description: string;
  metaRight?: string;
  href?: string;
  onSelect?: () => void;
}

interface SectionListViewProps {
  kicker: string;
  title: string;
  backLabel: string;
  onBack: () => void;
  rows: ArchiveListRow[];
}

export function SectionListView({
  kicker,
  title,
  backLabel,
  onBack,
  rows,
}: SectionListViewProps) {
  return (
    <section className="ed-section no-border">
      <div className="ed-article-meta-bar">
        <EditorialButton variant="ghost" onClick={onBack}>
          {backLabel}
        </EditorialButton>
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          {kicker} • [{String(rows.length).padStart(2, "0")}]
        </span>
      </div>

      <h2
        className="font-editorial-serif"
        style={{
          fontSize: "clamp(34px, 4.5vw, 54px)",
          lineHeight: 1,
          marginBottom: "24px",
        }}
      >
        {title}
      </h2>

      <div className="ed-list-archive">
        {rows.map((row, idx) => (
          <div
            key={row.id}
            className={`ed-list-row ${row.onSelect ? "clickable" : ""}`}
            onClick={row.onSelect}
          >
            <span className="font-editorial-mono ed-list-idx">
              {String(idx + 1).padStart(2, "0")}
            </span>

            <div>
              <span
                className="font-editorial-mono"
                style={{ color: "var(--accent)", display: "block", marginBottom: "4px" }}
              >
                {row.tag}
              </span>
              <h3 className="ed-list-title">{row.title}</h3>
              {row.subtitle && <div className="ed-list-sub">{row.subtitle}</div>}
              <p className="ed-list-desc">{row.description}</p>
            </div>

            <div className="ed-list-right font-editorial-mono">
              {row.metaRight && <span>{row.metaRight}</span>}
              {row.href && (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-btn-ghost font-editorial-mono"
                  onClick={(e) => e.stopPropagation()}
                >
                  OPEN ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
