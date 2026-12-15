import { CultureItem } from "../../../domain/portfolio/entities";

interface CultureDetailPanelProps {
  kicker: string;
  item: CultureItem;
  boxLabel: string;
}

export function CultureDetailPanel({
  kicker,
  item,
  boxLabel,
}: CultureDetailPanelProps) {
  return (
    <section className="ed-detail-panel" aria-live="polite">
      <div>
        <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
          {kicker}
        </span>
        <h3 className="ed-detail-title">
          {item.duration ? `${item.title} — ${item.subtitle}` : item.title}
        </h3>
        <div className="ed-detail-sub font-editorial-mono">{item.meta}</div>
        <p className="ed-detail-body">{item.philosophy}</p>
      </div>
      <div className="ed-lyric-box">
        <span className="font-editorial-mono" style={{ color: "var(--accent)" }}>
          {boxLabel}
        </span>
        <blockquote className="ed-lyric-quote">{item.quote}</blockquote>
        <p className="ed-lyric-note">{item.note}</p>
      </div>
    </section>
  );
}
