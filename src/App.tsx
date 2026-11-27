import React, { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { InfoPage } from './pages/InfoPage';
import { AboutPage } from './pages/AboutPage';
import { WhyPage } from './pages/WhyPage';
import { EcosystemPage } from './pages/EcosystemPage';
import { PerspectivesPage } from './pages/PerspectivesPage';
import { CommunityPage } from './pages/CommunityPage';
import { CareersPage } from './pages/CareersPage';
import { MeetPage } from './pages/MeetPage';
import { ContactPage } from './pages/ContactPage';
import { SideNav, type SideNavId, type SideNavTheme } from './components/SideNav';

type Page = 'home' | 'privacy' | 'terms' | 'about' | 'why' | 'ecosystem' | 'perspectives' | 'community' | 'products' | 'blogs' | 'careers' | 'meet' | 'contact';

const pageFromPath = (path: string): Page => {
  if (path === '/privacy') return 'privacy';
  if (path === '/terms') return 'terms';
  if (path === '/about') return 'about';
  if (path === '/why') return 'why';
  if (path === '/ecosystem') return 'ecosystem';
  if (path === '/perspectives') return 'perspectives';
  if (path === '/community') return 'community';
  if (path === '/products') return 'products';
  if (path === '/blogs') return 'blogs';
  if (path === '/careers') return 'careers';
  if (path === '/meet') return 'meet';
  if (path === '/contact') return 'contact';
  return 'home';
};

const pathFor = (page: Page) => (page === 'home' ? '/' : `/${page}`);

const HOME_SECTIONS: Partial<Record<SideNavId, string>> = {
  home: '#top',
};

const PAGE_FOR: Partial<Record<SideNavId, Page>> = {
  about: 'about',
  why: 'why',
  ecosystem: 'ecosystem',
  perspectives: 'perspectives',
  community: 'community',
  careers: 'careers',
  meet: 'meet',
  contact: 'contact',
};

const activeNav = (page: Page, _hash: string): SideNavId | null => {
  if (page === 'about') return 'about';
  if (page === 'why') return 'why';
  if (page === 'ecosystem') return 'ecosystem';
  if (page === 'perspectives') return 'perspectives';
  if (page === 'community') return 'community';
  if (page === 'careers') return 'careers';
  if (page === 'meet') return 'meet';
  if (page === 'contact') return 'contact';
  if (page !== 'home') return null;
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
  } else if (currentPage === 'about') {
    page = <AboutPage />;
  } else if (currentPage === 'why') {
    page = <WhyPage />;
  } else if (currentPage === 'ecosystem') {
    page = <EcosystemPage />;
  } else if (currentPage === 'perspectives') {
    page = <PerspectivesPage />;
  } else if (currentPage === 'community') {
    page = <CommunityPage />;
  } else if (currentPage === 'careers') {
    page = <CareersPage />;
  } else if (currentPage === 'meet') {
    page = <MeetPage />;
  } else if (currentPage === 'contact') {
    page = <ContactPage />;
  } else if (
    currentPage === 'products' ||
    currentPage === 'blogs'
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
