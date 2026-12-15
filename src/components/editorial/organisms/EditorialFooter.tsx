import { SectionId } from "../../../domain/portfolio/entities";

interface EditorialFooterProps {
  brandName: string;
  navItems: { id: SectionId; label: string }[];
  onSelectSection: (id: SectionId) => void;
  github: string;
  linkedin: string;
  email: string;
  copy: {
    footerTagline: string;
    footerNav: string;
    footerConnect: string;
    backTop: string;
    footerCopy: string;
  };
}

export function EditorialFooter({
  brandName,
  navItems,
  onSelectSection,
  github,
  linkedin,
  email,
  copy,
}: EditorialFooterProps) {
  return (
    <footer className="ed-footer">
      <div className="ed-footer-grid">
        <div>
          <div className="ed-footer-brand">{brandName}</div>
          <p className="ed-footer-tagline">{copy.footerTagline}</p>
        </div>

        <div>
          <span className="font-editorial-mono ed-footer-col-title">
            {copy.footerNav}
          </span>
          <ul className="ed-footer-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => onSelectSection(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="font-editorial-mono ed-footer-col-title">
            {copy.footerConnect}
          </span>
          <ul className="ed-footer-links">
            <li>
              <a href={`https://${github}`} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
            </li>
            <li>
              <a href={`https://www.${linkedin}`} target="_blank" rel="noreferrer">
                LINKEDIN ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`}>{email.toUpperCase()} ↗</a>
            </li>
            <li style={{ marginTop: "6px" }}>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                {copy.backTop}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="ed-footer-bottom font-editorial-mono">
        <span>{copy.footerCopy}</span>
        <span>YOGYAKARTA, ID (UTC+7) • VOL. 04</span>
      </div>
    </footer>
  );
}
