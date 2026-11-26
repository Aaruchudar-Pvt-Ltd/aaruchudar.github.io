import React, { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms'>('home');

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/privacy') {
      setCurrentPage('privacy');
    } else if (path === '/terms') {
      setCurrentPage('terms');
    } else {
      setCurrentPage('home');
    }

    const handlePopState = () => {
      const p = window.location.pathname;
      if (p === '/privacy') setCurrentPage('privacy');
      else if (p === '/terms') setCurrentPage('terms');
      else setCurrentPage('home');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: 'home' | 'privacy' | 'terms') => {
    setCurrentPage(page);
    const newPath = page === 'home' ? '/' : `/${page}`;
    window.history.pushState(null, '', newPath);
  };

  if (currentPage === 'privacy') {
    return <LegalPage page="privacy" onBack={() => navigateTo('home')} />;
  }

  if (currentPage === 'terms') {
    return <LegalPage page="terms" onBack={() => navigateTo('home')} />;
  }

  return <HomePage onNavigateLegal={navigateTo} />;
};
