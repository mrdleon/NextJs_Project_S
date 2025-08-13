import Image from 'next/image';
import styles from '../../styles/aboutstyle/AboutDes.module.css';

export default function AboutDes() {
  return (
    <section className={styles.aboutIntro}>
      <div className={styles.container}>
        <div className={styles.textContent}>
          <h1>Money shouldn’t be this hard.</h1>
          <p>
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
        <div className={styles.imageContent}>
          <Image
            src="/images/sybau.jpeg"
            alt="Family using app"
            width={600}
            height={500}
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
