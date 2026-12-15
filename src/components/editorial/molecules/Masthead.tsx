import { Lang } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";

interface MastheadProps {
  brandName: string;
  editionLabel: string;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  showAll: boolean;
  onToggleShowAll: () => void;
  nightMode: boolean;
  onToggleNightMode: () => void;
  liveDate: string;
  labels: {
    statusWork: string;
    btnShowAll: string;
    btnInvert: string;
  };
}

export function Masthead({
  brandName,
  editionLabel,
  lang,
  onChangeLang,
  showAll,
  onToggleShowAll,
  nightMode,
  onToggleNightMode,
  liveDate,
  labels,
}: MastheadProps) {
  return (
    <header className="ed-masthead">
      <div className="ed-masthead-left font-editorial-mono">
        <span>{editionLabel}</span>
        <span>{liveDate || "—"}</span>
      </div>
      <div className="ed-masthead-center">{brandName}</div>
      <div className="ed-masthead-right font-editorial-mono">
        <span>
          <span className="ed-dot-live" />
          {labels.statusWork}
        </span>
        <div className="ed-lang-switch" role="group" aria-label="Language switcher">
          <button
            type="button"
            className={`ed-lang-btn font-editorial-mono ${lang === "id" ? "active" : ""}`}
            onClick={() => onChangeLang("id")}
          >
            ID
          </button>
          <button
            type="button"
            className={`ed-lang-btn font-editorial-mono ${lang === "en" ? "active" : ""}`}
            onClick={() => onChangeLang("en")}
          >
            EN
          </button>
        </div>
        <EditorialButton variant="ghost" active={showAll} onClick={onToggleShowAll}>
          {labels.btnShowAll}
        </EditorialButton>
        <EditorialButton variant="ghost" active={nightMode} onClick={onToggleNightMode}>
          {labels.btnInvert}
        </EditorialButton>
      </div>
    </header>
  );
}
