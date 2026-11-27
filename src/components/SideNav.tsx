import React from 'react';
import { createPortal } from 'react-dom';

export type SideNavId = 'about' | 'products' | 'blogs' | 'careers' | 'contact';
export type SideNavTheme = 'dark' | 'light' | 'pink';

const LINKS: { id: SideNavId; label: string }[] = [
  { id: 'about', label: 'About us' },
  { id: 'products', label: 'Products' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact us' },
];

interface SideNavProps {
  theme?: SideNavTheme;
  active: SideNavId | null;
  onSelect: (id: SideNavId) => void;
}

export const SideNav: React.FC<SideNavProps> = ({
  theme = 'dark',
  active,
  onSelect,
}) => {
  const nav = (
    <nav className={`side-nav is-${theme}`} aria-label="Pages">
      <img className="side-nav-mark" src="/Fav.png" alt="" width={512} height={512} />
      <ul id="side-nav-links">
        {LINKS.map((link) => {
          const isCurrent = active === link.id;
          return (
            <li key={link.id}>
              <button
                type="button"
                className={isCurrent ? 'is-current' : undefined}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => onSelect(link.id)}
              >
                {link.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return createPortal(nav, document.body);
};
