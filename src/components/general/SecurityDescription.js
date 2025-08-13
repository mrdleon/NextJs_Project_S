import styles from '../../styles/generalstyle/SecurityDescription.module.css';
import Image from 'next/image';

export default function SecurityDescription() {
  return (
    <section className={styles.securityDescription}>
      <div className={styles.header}>
        <h2>In Saasina we trust.</h2>
        <p>
          lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p>lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
      </div>
      <div className={styles.featuresGrid}>
        <div className={styles.card}>
          <Image src="" alt="Encryption" width={48} height={48} />
          {/* <img src="/images/iseng.jpg" alt="anime girl" width={48} height={48} /> */}
          <h3>Top-Tier Encryption</h3>
          <p>
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <div className={styles.card}>
          <Image src="" alt="Bank" width={48} height={48} />
          <h3>Secure Bank Linking</h3>
          <p>
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <div className={styles.card}>
          <Image src="" alt="Shield" width={48} height={48} />
          <h3>Data protection</h3>
          <p>
           lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <div className={styles.card}>
          <Image src="" alt="Privacy" width={48} height={48} />
          <h3>Privacy on your terms</h3>
          <p>
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>
    </section>
  );
}
