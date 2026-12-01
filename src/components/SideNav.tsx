import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export type SideNavId =
  | 'home'
  | 'about'
  | 'why'
  | 'ecosystem'
  | 'perspectives'
  | 'community'
  | 'careers'
  | 'meet'
  | 'contact';
export type SideNavTheme = 'dark' | 'light' | 'pink';

const LINKS: { id: SideNavId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Aaruchudar' },
  { id: 'why', label: 'Why Human Intelligence' },
  { id: 'ecosystem', label: 'Our Ecosystem' },
  { id: 'perspectives', label: 'Perspectives & Insights' },
  { id: 'community', label: 'Community' },
  { id: 'careers', label: 'Careers' },
  { id: 'meet', label: 'Meet Aaruchudar' },
  { id: 'contact', label: 'Contact Us' },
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
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const nav = (
    <nav ref={navRef} className={`side-nav is-${theme}${open ? ' is-open' : ''}`} aria-label="Pages">
      <div className="side-nav-bar">
        <button
          type="button"
          className="side-nav-burger"
          aria-expanded={open}
          aria-controls="side-nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <ul id="side-nav-links">
        {LINKS.map((link) => {
          const isCurrent = active === link.id;
          return (
            <li key={link.id}>
              <button
                type="button"
                className={isCurrent ? 'is-current' : undefined}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => {
                  onSelect(link.id);
                  setOpen(false);
                }}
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
