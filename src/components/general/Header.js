import { useState, useEffect } from 'react';
import Link from 'next/link';

import { useRouter } from 'next/router'; 

import styles from '../../styles/generalstyle/Header.module.css';
import DesktopNav from '../responsif/DesktopNav';
import MobileMenu from '../responsif/MobileMenu';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  const router = useRouter();
  const { pathname } = router;

  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Panggil sekali untuk mengatur state awal saat path berubah, WAJIB!!! 
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const getHeaderClass = () => {
    if (isHomePage && !isScrolled) {
      return `${styles.header} ${styles.homeHeader}`;
    }
    return `${styles.header} ${styles.defaultHeader} ${isScrolled ? styles.scrolled : ''}`;
  };

  return (
    <header className={getHeaderClass()}>
      <Link href="/" className={styles.logo}>
        SaaSina
      </Link>
      <DesktopNav styles={styles} />
      <MobileMenu 
        styles={styles} 
        isHomePage={isHomePage} 
        isScrolled={isScrolled} 
      />
    </header>
  );
}