import { useEffect, useMemo, useState } from 'react';
import type { InfoSection } from './Information';
import AtlasSprite from './AtlasSprite';
import { resolveSprite, type SpriteRect } from '../api/assets';
import { PLACEHOLDER_ITEM_ICON } from '../api/placeholders';
import '../styles/Information.css';

interface InfoSidebarProps {
  sections: InfoSection[];
  selectedSection: string;
  onSectionChange: (sectionId: string) => void;
}

function SidebarIcon({ section }: { section: InfoSection }) {
  const [sprite, setSprite] = useState<SpriteRect | string | null>(null);

  useEffect(() => {
    if (section.iconItemId == null) {
      setSprite(null);
      return;
    }
    let cancelled = false;
    resolveSprite(section.iconItemId, 'items/icons')
      .then((resolved) => {
        if (!cancelled) setSprite(resolved);
      })
      .catch(() => {
        if (!cancelled) setSprite(null);
      });
    return () => {
      cancelled = true;
    };
  }, [section.iconItemId]);

  if (section.iconItemId != null) {
    return (
      <AtlasSprite
        sprite={sprite}
        alt=""
        className="sidebar-icon"
        fallback={section.icon || PLACEHOLDER_ITEM_ICON}
        fit={{ maxWidth: 24, maxHeight: 24 }}
      />
    );
  }

  return <img src={section.icon} alt="" className="sidebar-icon" />;
}

const InfoSidebar = ({ sections, selectedSection, onSectionChange }: InfoSidebarProps) => {
  const categories = useMemo(
    () => Array.from(new Set(sections.map((section) => section.category))),
    [sections]
  );

  const categoryOfSelected = sections.find((s) => s.id === selectedSection)?.category;

  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const category of categories) {
      initial[category] = category === categoryOfSelected || categories.indexOf(category) === 0;
    }
    return initial;
  });

  useEffect(() => {
    if (!categoryOfSelected) return;
    setOpenCategories((prev) =>
      prev[categoryOfSelected] ? prev : { ...prev, [categoryOfSelected]: true }
    );
  }, [categoryOfSelected]);

  const toggleCategory = (category: string) => {
    setOpenCategories((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <div className="info-sidebar">
      <div className="scrollable-content">
        {categories.map((category) => {
          const open = openCategories[category] ?? false;
          const items = sections.filter((section) => section.category === category);
          return (
            <div
              key={category}
              className={`sidebar-category ${open ? 'is-open' : 'is-collapsed'}`}
            >
              <button
                type="button"
                className="sidebar-category-toggle"
                onClick={() => toggleCategory(category)}
                aria-expanded={open}
              >
                <span>{category}</span>
                <span className="sidebar-category-chevron" aria-hidden>
                  {open ? '▾' : '▸'}
                </span>
              </button>
              {open && (
                <ul>
                  {items.map((section) => (
                    <li
                      key={section.id}
                      className={`sidebar-item ${selectedSection === section.id ? 'active' : ''}`}
                      onClick={() => onSectionChange(section.id)}
                    >
                      <SidebarIcon section={section} />
                      <span>{section.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InfoSidebar;
