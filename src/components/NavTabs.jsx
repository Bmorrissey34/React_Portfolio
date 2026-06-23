import React, { useState } from 'react';
import styles from './NavTabs.module.css';

function NavTabs({ currentPage, handlePageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = ['About', 'Portfolio', 'Resume', 'Contact', 'Travel'];

  const toggleMenu = () => {
    setMenuOpen((isOpen) => !isOpen);
  };

  const handleNavClick = (page) => {
    handlePageChange(page);
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#about" onClick={() => handleNavClick('About')}>
        <span className={styles.brandMark}>BM</span>
        <span>
          <strong>Brendan Morrissey</strong>
          <small>Software Developer</small>
        </span>
      </a>
      <button
        type="button"
        className={styles.menuIcon}
        onClick={toggleMenu}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`${styles.nav} ${menuOpen ? styles.show : ''}`}>
        {pages.map((page) => (
          <li className={styles.navItem} key={page}>
            <a
              href={`#${page.toLowerCase()}`}
              onClick={() => handleNavClick(page)}
              className={currentPage === page ? `${styles.navLink} ${styles.active}` : styles.navLink}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

export default NavTabs;
