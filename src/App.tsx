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

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(() => pageFromPath(window.location.pathname));
  const [theme, setTheme] = useState<SideNavTheme>('dark');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(pageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'home') setTheme('dark');
    const nextPath = pathFor(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  const onSelect = (id: SideNavId) => navigateTo(id);

  const infoPages = ['about', 'products', 'blogs', 'careers', 'contact'] as const;
  const active: SideNavId | null = (infoPages as readonly string[]).includes(currentPage)
    ? (currentPage as SideNavId)
    : null;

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

  return (
    <>
      {page}
      <SideNav theme={currentPage === 'home' ? theme : 'dark'} active={active} onSelect={onSelect} />
    </>
  );
};
