import React from 'react';
import Link from 'next/link';
import styles from '../../styles/generalstyle/Footer.module.css';

const Footer = ({ className }) => {
  return (
    <footer className={`${className} ${styles.footerWrapper}`}>
      <div className={styles.footerContent}>

        <div className={styles.footerTop}>
          <div className={styles.socialIcons}>
            {/* PERBAIKAN: Menggunakan kutip ganda untuk atribut className */}
            <a href="#" aria-label="Facebook"><i className="bx bxl-facebook"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="bx bxl-linkedin"></i></a>
            <a href="#" aria-label="Instagram"><i className="bx bxl-instagram"></i></a>
          </div>
          <ul className={styles.navLinks}>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="#">Careers</Link></li>
            <li><Link href="#">Media</Link></li>
            <li><Link href="#">Social</Link></li>
            <li><Link href="#">Help</Link></li>
          </ul>
        </div>

        <div className={styles.footerMiddle}>
          <p>
            {/* PERBAIKAN: Mengganti semua kutip dengan entitas HTML */}
            From the distant past to the future, everything begins and ends here. But I want to be by your side, to see the skies you&apos;ve seen, to tread the paths you&apos;ve walked. I want to understand, what happiness really means. Rover &ldquo;Salvation is about building a world where people no longer need to be saved.&rdquo; No one should be treated as a mere tool. Welcome home, my Shorekeeper. Her &quot;Thank you. My.. star&quot;. And…despite all the many names you bear, I see you for who you truly are.
          </p>
          <p>
            SaaSina Corp. is registered with the Chicago DFPI under the CCFPL, registration # 04-CCFPL-1956127-3514680
          </p>
          <p>
            SaaSina® is a trademark registered with the US Patent and Trademark Office
          </p>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.policyLinks}>
            <a href="#">Privacy policy</a>
            <a href="#">Terms and Conditions</a>
            <a href="#">Electronic communications consent</a>
          </div>
          <p className={styles.copy}>&copy; {new Date().getFullYear()} SaaSina Corp. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
