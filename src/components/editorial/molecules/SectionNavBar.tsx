import { useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);

  const activeLabel =
    items.find((i) => i.id === activeSection)?.label ?? items[0]?.label ?? "MENU";

  const handleSelect = (id: SectionId) => {
    onSelectSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="ed-nav-bar" aria-label="Section navigation">
        {/* Desktop Inline Tabs */}
        <div className="ed-nav-tabs font-editorial-mono">
          {items.map((item) => (
            <EditorialButton
              key={item.id}
              variant="tab"
              active={!showAll && activeSection === item.id}
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </EditorialButton>
          ))}
        </div>

        {/* Mobile Hamburger Header */}
        <div className="ed-mobile-nav-head">
          <button
            type="button"
            className="ed-hamburger-btn font-editorial-mono"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? "×" : "☰"}</span>
            <span>{menuOpen ? "CLOSE" : activeLabel}</span>
          </button>
          <span className="font-editorial-mono" style={{ color: "var(--muted)" }}>
            {locationBadge}
          </span>
        </div>

        {/* Desktop Right Location Badge */}
        <span
          className="font-editorial-mono ed-desktop-loc"
          style={{ color: "var(--muted)" }}
        >
          {locationBadge}
        </span>

        {/* Mobile Hamburger Dropdown Drawer */}
        {menuOpen && (
          <div className="ed-mobile-drawer font-editorial-mono">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ed-mobile-drawer-item ${
                  !showAll && activeSection === item.id ? "active" : ""
                }`}
                onClick={() => handleSelect(item.id)}
              >
                <span>{item.label}</span>
                <span>{!showAll && activeSection === item.id ? "●" : "→"}</span>
              </button>
            ))}
          </div>
        )}

        <div className="ed-reading-progress" aria-hidden="true">
          <div
            className="ed-reading-progress-bar"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>
    </>
  );
}
