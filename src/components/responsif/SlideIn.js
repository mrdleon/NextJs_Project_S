import { useInView } from 'react-intersection-observer';
import styles from '../../styles/animations.module.css';

// Komponen untuk animasi slide-in
const SlideIn = ({ children, direction = 'up' }) => {
  const { ref, inView } = useInView({
    triggerOnce: true, // Animasi jalan sekali
    threshold: 0.1, // muncul saat 10%
  });

  // Arah slide
  const directionClass = {
    up: styles.slideUp,
    left: styles.slideLeft,
    right: styles.slideRight,
  }[direction];

  return (
    <div
      ref={ref}
      className={`${styles.hidden} ${directionClass} ${inView ? styles.visible : ''}`}
    >
      {children}
    </div>
  );
};

export default SlideIn;