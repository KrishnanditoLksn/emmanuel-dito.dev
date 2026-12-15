import { SectionId } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

interface AboutSectionProps {
  copy: {
    sec1Kicker: string;
    sec1Title: string;
    updatedDec: string;
    heroHeadlineBefore: string;
    heroHeadlineEm: string;
    heroHeadlineAfter: string;
    heroQuote: string;
    ctaProjects: string;
    ctaCv: string;
    dossierRoleLbl: string;
    dossierRoleVal: string;
    dossierStackLbl: string;
    dossierStackVal: string;
    dossierLocLbl: string;
    dossierLocVal: string;
    dossierMailLbl: string;
    viewAllBtn?: string;
  };
  email: string;
  onNavigate: (id: SectionId) => void;
  onViewAll?: () => void;
}

export function AboutSection({
  copy,
  email,
  onNavigate,
  onViewAll,
}: AboutSectionProps) {
  return (
    <section id="sec-about" className="ed-section">
      <SectionHeader
        kicker={copy.sec1Kicker}
        title={copy.sec1Title}
        hint={copy.updatedDec}
        animatedRule
        actionLabel={copy.viewAllBtn}
        onAction={onViewAll}
      />

      <div className="ed-about-grid">
        <div>
          <h1 className="font-editorial-serif ed-hero-headline ed-ink-stagger-1">
            {copy.heroHeadlineBefore}
            <em>{copy.heroHeadlineEm}</em>
            {copy.heroHeadlineAfter}
          </h1>
          <p className="ed-pull-quote ed-ink-stagger-2">{copy.heroQuote}</p>
          <div
            className="ed-ink-stagger-3"
            style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
          >
            <EditorialButton variant="solid" onClick={() => onNavigate("sec-projects")}>
              {copy.ctaProjects}
            </EditorialButton>
            <EditorialButton variant="ghost" onClick={() => onNavigate("sec-contact")}>
              {copy.ctaCv}
            </EditorialButton>
          </div>
        </div>

        <aside className="ed-dossier-box">
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierRoleLbl}</span>
            <strong>{copy.dossierRoleVal}</strong>
          </div>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierStackLbl}</span>
            <strong>{copy.dossierStackVal}</strong>
          </div>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierLocLbl}</span>
            <strong>{copy.dossierLocVal}</strong>
          </div>
          <div className="ed-dossier-row">
            <span className="font-editorial-mono">{copy.dossierMailLbl}</span>
            <strong>{email}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
