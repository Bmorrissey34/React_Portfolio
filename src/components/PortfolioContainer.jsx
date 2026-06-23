import React, { useEffect, useState } from 'react';
import NavTabs from './NavTabs';
import Resume from './pages/Resume';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import Travel from './pages/Travel';
import './assets/styles/animations.css';

const pages = ['About', 'Portfolio', 'Resume', 'Contact', 'Travel'];

const getPageFromHash = () => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return pages.find((page) => page.toLowerCase() === hash) || 'About';
};

export default function PortfolioContainer() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    const pageClasses = 'fade-in';
    switch (currentPage) {
      case 'About':
        return <div className={pageClasses}><About /></div>;
      case 'Portfolio':
        return <div className={pageClasses}><Portfolio /></div>;
      case 'Resume':
        return <div className={pageClasses}><Resume /></div>;
      case 'Contact':
        return <div className={pageClasses}><Contact /></div>;
      case 'Travel':
        return <div className={pageClasses}><Travel /></div>;
      default:
        return <div className={pageClasses}><About /></div>;
    }
  };

  return (
    <div className="site-shell">
      <NavTabs currentPage={currentPage} handlePageChange={handlePageChange} />
      <main className="page-shell">{renderPage()}</main>
    </div>
  );
}
