import { SectionId } from "../../../domain/portfolio/entities";
import { EditorialButton } from "../atoms/EditorialButton";

interface NavItem {
  id: SectionId;
  label: string;
}

interface SectionNavBarProps {
  items: NavItem[];
  activeSection: SectionId;
  showAll: boolean;
  onSelectSection: (id: SectionId) => void;
  locationBadge: string;
  scrollProgress: number;
}

export function SectionNavBar({
  items,
  activeSection,
  showAll,
  onSelectSection,
  locationBadge,
  scrollProgress,
}: SectionNavBarProps) {
  return (
    <>
      <nav className="ed-nav-bar" aria-label="Section navigation">
        <div className="ed-nav-tabs font-editorial-mono">
          {items.map((item) => (
            <EditorialButton
              key={item.id}
              variant="tab"
              active={!showAll && activeSection === item.id}
              onClick={() => onSelectSection(item.id)}
            >
              {item.label}
            </EditorialButton>
          ))}
        </div>
        <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
          {locationBadge}
        </span>
      </nav>

      <div className="ed-reading-progress" aria-hidden="true">
        <div
          className="ed-reading-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </>
  );
}
