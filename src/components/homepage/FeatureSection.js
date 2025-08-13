import Image from 'next/image';
import styles from '../../styles/homestyle/FeatureSection.module.css';

export default function FeatureSection() {
  return (
    <div className={styles.wrapper}>
      {/* Gambar Kiri */}
      <div className={`${styles.imageWrapper} ${styles.imageLeft}`}>
        <Image 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&q=80" 
          alt="Abstract art" 
          width={250} 
          height={320} 
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
      </div>

      {/* Gambar Kanan Atas */}
      <div className={`${styles.imageWrapper} ${styles.imageTopRight}`}>
        <Image 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&q=80" 
          alt="Woman on phone" 
          width={280} 
          height={200}
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
      </div>

      {/* Gambar Kanan Bawah */}
      <div className={`${styles.imageWrapper} ${styles.imageBottomRight}`}>
        <Image 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&q=80" 
          alt="People collaborating" 
          width={320} 
          height={240} 
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
      </div>

      {/* Kontainer Utama di Tengah */}
      <div className={styles.mainCard}>
        <h2>How to Genie your money.</h2>
        <ol className={styles.steps}>
          <li>
            <span className={styles.stepNumber}>1</span>
            <div className={styles.stepContent}>
              <h3>Sign up</h3>
              {/* PERBAIKAN: Mengganti ' dengan &apos; */}
              <p>Takes two minutes. Maybe less if you&apos;re a genie.</p>
            </div>
          </li>
          <li>
            <span className={styles.stepNumber}>2</span>
            <div className={styles.stepContent}>
              <h3>Link your bank</h3>
              <p>We peep your finances (securely, of course).</p>
            </div>
          </li>
          <li>
            <span className={styles.stepNumber}>3</span>
            <div className={styles.stepContent}>
              <h3>Score a cash advance</h3>
              <p>Request a boost and get up to $150*. Just like that.</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
