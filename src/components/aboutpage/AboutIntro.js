import Image from 'next/image';
import styles from '../../styles/aboutstyle/AboutIntro.module.css'; 

export default function AboutIntro() {
  return (
    <section className={styles.wrapper}>
      <h1 className={styles.headline}>
        Making money work for you.
      </h1>
      <p className={styles.subheadline}>
        {/* PERBAIKAN: Mengganti ' dengan &apos; */}
        We&apos;re on a mission to help you ditch the debt trap, live beyond your next paycheck, and actually get the help you need when you need it.
      </p>

      <div className={styles.imageContainer}>
        <Image
          src="/images/iseng.jpg"
          alt="Team working together in an office"
          fill // Gunakan 'fill' untuk mengisi kontainer
          style={{ objectFit: 'cover' }} // Pastikan gambar menutupi area tanpa distorsi
          priority={true}
        />
      </div>
    </section>
  );
}
