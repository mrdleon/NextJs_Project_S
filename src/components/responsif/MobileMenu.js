'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MobileMenu({ styles, isHomePage, isScrolled, pathname }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const getIconClass = () => {
    // Kelas dasar untuk ikon hamburger/silang
    let classes = `bx ${isMenuOpen ? 'bx-x' : 'bx-menu'} ${styles.menuIcon}`;

    // Logika penting: Jika menu terbuka DI homepage, DAN halaman BELUM di-scroll,
    if (isMenuOpen && isHomePage && !isScrolled) {
      classes += ` ${styles.iconOpenOnHome}`;
    }

    return classes;
  };

  return (
    <>
      <div
        className={getIconClass()}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      ></div>

      <ul className={`${styles.mobileNavlist} ${isMenuOpen ? styles.open : ''}`}>
        <li><Link href="/about">About Us</Link></li>
        <li><Link href="/career">Career</Link></li>
        <li><Link href="/help">Help</Link></li>
      </ul>
    </>
  );
}