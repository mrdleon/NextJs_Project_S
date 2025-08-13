import Image from 'next/image';
import styles from '../../styles/aboutstyle/AboutSell.module.css';

export default function AboutSell() {
  return (
    <section className={styles.aboutDes}>
      <div className={styles.imageWrapper}>
        <Image
          src="/images/sybau.jpeg"
          alt="Person holding phone"
          width={500}
          height={600}
          className={styles.image}
        />
      </div>
      <div className={styles.textWrapper}>
        <h2>What we’re all about</h2>

        <div className={styles.item}>
          <h3>Smart</h3>
          <p>Financial tools that don’t make your brain hurt.</p>
        </div>

        <div className={styles.item}>
          <h3>Fast</h3>
          <p>Real help, real cash, real results—no waiting games.</p>
        </div>

        <div className={styles.item}>
          <h3>Safe</h3>
          <p>Bank-level security, without the bank-level attitude.</p>
        </div>

        <div className={styles.item}>
          <h3>For You</h3>
          <p>We don’t win unless you do.</p>
        </div>
      </div>
    </section>
  );
}
