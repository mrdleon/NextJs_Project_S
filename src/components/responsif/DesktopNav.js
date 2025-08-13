import Link from 'next/link';

export default function DesktopNav({ styles }) {
  return (
    <ul className={styles.desktopNavlist}>
      <li><Link href="/about">About Us</Link></li>
      <li><Link href="/career">Career</Link></li>
      <li><Link href="/help">Help</Link></li>
    </ul>
  );
}