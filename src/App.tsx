import React, { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { InfoPage } from './pages/InfoPage';
import { SideNav, type SideNavId, type SideNavTheme } from './components/SideNav';

type Page = 'home' | 'privacy' | 'terms' | 'about' | 'products' | 'blogs' | 'careers' | 'contact';

const pageFromPath = (path: string): Page => {
  if (path === '/privacy') return 'privacy';
  if (path === '/terms') return 'terms';
  if (path === '/about') return 'about';
  if (path === '/products') return 'products';
  if (path === '/blogs') return 'blogs';
  if (path === '/careers') return 'careers';
  if (path === '/contact') return 'contact';
  return 'home';
};

const pathFor = (page: Page) => (page === 'home' ? '/' : `/${page}`);

const HOME_SECTIONS: Partial<Record<SideNavId, string>> = {
  home: '#top',
  why: '#why',
  ecosystem: '#products',
  community: '#waitlist-section',
};

const PAGE_FOR: Partial<Record<SideNavId, Page>> = {
  about: 'about',
  perspectives: 'blogs',
  careers: 'careers',
  meet: 'contact',
};

const activeNav = (page: Page, hash: string): SideNavId | null => {
  if (page === 'about') return 'about';
  if (page === 'blogs') return 'perspectives';
  if (page === 'careers') return 'careers';
  if (page === 'contact') return 'meet';
  if (page !== 'home') return null;
  if (hash === '#why') return 'why';
  if (hash === '#products') return 'ecosystem';
  if (hash === '#waitlist-section') return 'community';
  return 'home';
};

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(() => pageFromPath(window.location.pathname));
  const [hash, setHash] = useState(() => window.location.hash);
  const [theme, setTheme] = useState<SideNavTheme>('dark');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(pageFromPath(window.location.pathname));
      setHash(window.location.hash);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setHash('');
    if (page !== 'home') setTheme('dark');
    const nextPath = pathFor(page);
    if (`${window.location.pathname}${window.location.hash}` !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  const onSelect = (id: SideNavId) => {
    const section = HOME_SECTIONS[id];
    if (section) {
      const nextHash = section === '#top' ? '' : section;
      const alreadyHome = currentPage === 'home';
      if (!alreadyHome) {
        setCurrentPage('home');
        setTheme('dark');
      }
      const nextUrl = nextHash ? `/${nextHash}` : '/';
      if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      setHash(nextHash);
      if (alreadyHome) {
        window.dispatchEvent(new CustomEvent('home-nav', { detail: section }));
      }
      return;
    }
    const page = PAGE_FOR[id];
    if (page) navigateTo(page);
  };

  const active = activeNav(currentPage, hash);

  let page: React.ReactNode;
  if (currentPage === 'privacy' || currentPage === 'terms') {
    page = <LegalPage page={currentPage} onBack={() => navigateTo('home')} />;
  } else if (
    currentPage === 'about' ||
    currentPage === 'products' ||
    currentPage === 'blogs' ||
    currentPage === 'careers' ||
    currentPage === 'contact'
  ) {
    page = <InfoPage page={currentPage} onHome={() => navigateTo('home')} />;
  } else {
    page = (
      <HomePage
        onNavigateLegal={navigateTo}
        onOpenPage={navigateTo}
        onTheme={setTheme}
      />
    );
  }

  const logoTheme = currentPage === 'home' ? theme : 'dark';

  return (
    <>
      {page}
      <button
        type="button"
        className={`site-logo is-${logoTheme}`}
        aria-label="Aaruchudar, back to home"
        onClick={() => onSelect('home')}
      >
        <img src="/aaruchudar-mark.png" alt="" width={508} height={568} />
      </button>
      <SideNav theme={logoTheme} active={active} onSelect={onSelect} />
    </>
  );
};
