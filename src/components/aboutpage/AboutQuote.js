import styles from '../../styles/aboutstyle/AboutQuote.module.css';

export default function CEOQuote() {
  return (
    <section className={styles.ceoSection}>
      <div className={styles.content}>
        
        <p className={styles.quote}>
          {/* PERBAIKAN: Mengganti " dengan &quot; */}
          &quot;Menurut saya umur 12 tahun adalah bukan masalah, karena dengan usia 12 tahun itulah kita dengan mudahnya bisa mendidik, membentuk sesuai dengan keinginan saya, BUAT JADI ISTRI!&quot;
        </p>
        <p className={styles.author}>— Fariz Z., Founder & CEO</p>
      </div>
    </section>
  );
}
