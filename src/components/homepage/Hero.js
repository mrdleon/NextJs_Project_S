import { useEffect, useRef } from 'react';
import styles from '../../styles/homestyle/Hero.module.css';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    // Efek scaling saat scroll tetap aktif
    const handleScroll = () => {
      if (heroRef.current) {
        let scrollY = window.scrollY;
        let maxScroll = 300;
        let scale = Math.max(0.95, 1 - (scrollY / maxScroll) * 0.05);
        let radius = Math.min(20, (scrollY / maxScroll) * 30);
        heroRef.current.style.transform = `scale(${scale})`;
        heroRef.current.style.transformOrigin = "top center";
        heroRef.current.style.borderRadius = `${radius}px`;
      }
    };
    window.addEventListener('scroll', handleScroll);

    ////////////////
    
    if (typeof window !== 'undefined') {
      const ScrollReveal = require('scrollreveal');
      const sr = ScrollReveal.default({ duration: 2600, reset: true });

      sr.reveal(`.${styles.heroTitle}`, { delay: 1400, duration: 1100, origin: 'bottom', distance: '75px' });
      sr.reveal(`.${styles.heroGlow}`, {
        delay: 50, duration: 500, origin: 'bottom', distance: '100px', opacity: 0, easing: 'ease-in-out',
        afterReveal: (el) => { el.style.opacity = 1; }
      });
      sr.reveal(`.${styles.heroP}`, { opacity: 0, delay: 1500, duration: 1100, origin: 'bottom', distance: '95px' });
    }
    
    ////////////////

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.heroGlow}></div>
      <div className={styles.heroTitle}>
        <h1 className={styles.heroCarousel}>
          Build your <span className={styles.wordSlider}>
            <span> software.</span>
            <span> website.</span>
            <span> solution.</span>
            <span> aplikasi.</span>
          </span>
        </h1>
      </div>
      <div className={styles.heroP}>
        <p>Solusi Digital semua masalahmu, mulai dari buat website untuk bisnis, software sistem managemen bisnis, otomatisasi layanan, dll.</p>
      </div>
    </section>
  );
}