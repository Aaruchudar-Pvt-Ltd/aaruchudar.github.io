import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { SideNav, type SideNavId, type SideNavTheme } from './components/SideNav';
import { WaitlistFooter } from './components/WaitlistFooter';
import { WaitlistSection } from './components/WaitlistSection';

const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const InfoPage = lazy(() => import('./pages/InfoPage').then((m) => ({ default: m.InfoPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const WhyPage = lazy(() => import('./pages/WhyPage').then((m) => ({ default: m.WhyPage })));
const EcosystemPage = lazy(() => import('./pages/EcosystemPage').then((m) => ({ default: m.EcosystemPage })));
const PerspectivesPage = lazy(() => import('./pages/PerspectivesPage').then((m) => ({ default: m.PerspectivesPage })));
const CommunityPage = lazy(() => import('./pages/CommunityPage').then((m) => ({ default: m.CommunityPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const MeetPage = lazy(() => import('./pages/MeetPage').then((m) => ({ default: m.MeetPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));

type Page =
  | 'home'
  | 'privacy'
  | 'terms'
  | 'about'
  | 'why'
  | 'ecosystem'
  | 'perspectives'
  | 'community'
  | 'products'
  | 'blogs'
  | 'careers'
  | 'meet'
  | 'contact';

const PATH_TO_PAGE: Record<string, Page> = {
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/about': 'about',
  '/why': 'why',
  '/ecosystem': 'ecosystem',
  '/perspectives': 'perspectives',
  '/community': 'community',
  '/products': 'products',
  '/blogs': 'blogs',
  '/careers': 'careers',
  '/meet': 'meet',
  '/contact': 'contact',
};

const pageFromPath = (path: string): Page => PATH_TO_PAGE[path] ?? 'home';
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

const ACTIVE_NAV_FOR_PAGE: Partial<Record<Page, SideNavId>> = {
  home: 'home',
  about: 'about',
  why: 'why',
  ecosystem: 'ecosystem',
  perspectives: 'perspectives',
  community: 'community',
  careers: 'careers',
  meet: 'meet',
  contact: 'contact',
};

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

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
    if (page !== 'home') setTheme('dark');
    const nextPath = pathFor(page);
    if (`${window.location.pathname}${window.location.hash}` !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  }, []);

  const onSelect = useCallback(
    (id: SideNavId) => {
      const section = HOME_SECTIONS[id];
      if (section) {
        const nextHash = section === '#top' ? '' : section;
        const alreadyHome = currentPage === 'home';
        if (!alreadyHome) {
          setCurrentPage('home');
          setTheme('dark');
          window.scrollTo(0, 0);
        }
        const nextUrl = nextHash ? `/${nextHash}` : '/';
        if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
          window.history.pushState(null, '', nextUrl);
        }
        if (alreadyHome) {
          window.dispatchEvent(new CustomEvent('home-nav', { detail: section }));
        }
        return;
      }
      const nextPage = PAGE_FOR[id];
      if (nextPage) navigateTo(nextPage);
    },
    [currentPage, navigateTo]
  );

  const openFooterPage = useCallback(
    (nextPage: 'home' | 'about' | 'products' | 'perspectives' | 'contact', hashTarget?: string) => {
      if (nextPage === 'home' && hashTarget) {
        const alreadyHome = currentPage === 'home';
        if (!alreadyHome) {
          setCurrentPage('home');
          setTheme('dark');
          window.scrollTo(0, 0);
        }
        const nextUrl = `/${hashTarget}`;
        if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
          window.history.pushState(null, '', nextUrl);
        }
        if (alreadyHome) {
          window.dispatchEvent(new CustomEvent('home-nav', { detail: hashTarget }));
        }
        return;
      }
      if (nextPage === 'home') {
        onSelect('home');
        return;
      }
      navigateTo(nextPage);
    },
    [currentPage, navigateTo, onSelect]
  );

  const goHome = useCallback(() => navigateTo('home'), [navigateTo]);
  const active = ACTIVE_NAV_FOR_PAGE[currentPage] ?? null;

  let page: React.ReactNode;
  if (currentPage === 'privacy' || currentPage === 'terms') {
    page = <LegalPage page={currentPage} onBack={goHome} />;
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
  } else if (currentPage === 'products' || currentPage === 'blogs') {
    page = <InfoPage page={currentPage} onHome={goHome} />;
  } else {
    page = <HomePage onTheme={setTheme} />;
  }

  const logoTheme = currentPage === 'home' ? theme : 'dark';

  return (
    <>
      <Suspense fallback={null}>{page}</Suspense>
      {currentPage !== 'home' && (
        <div className="mobile-route-waitlist">
          <WaitlistSection />
        </div>
      )}
      <WaitlistFooter
        isHome={currentPage === 'home'}
        onNavigateLegal={navigateTo}
        onOpenPage={openFooterPage}
      />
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
