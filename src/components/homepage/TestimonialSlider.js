'use client';
import styles from '../../styles/homestyle/TestimonialSlider.module.css';
import { useEffect, useRef, useState } from 'react';

const rawTestimonials = [
  {
    text: `"lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."`,
    name: 'Shannonlees',
    borderColor: '#e9c46a', 
  },
  {
    text: `"lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."`,
    name: 'Julian',
    borderColor: '#f4a261', 
  },
  {
    text: `"lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."`,
    name: 'Darsalinas',
    borderColor: '#e76f51', 
  },
  {
    text: `"i love children"`,
    name: 'Fariz',
    borderColor: '#2a9d8f', 
  },
];

// Kembali ke cloning 2 item untuk efek 'peeking' di desktop
const testimonials = [
  ...rawTestimonials.slice(-2),
  ...rawTestimonials,
  ...rawTestimonials.slice(0, 2),
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(2); // Mulai dari item "real" pertama
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  const slideNext = () => {
    setIndex((prevIndex) => prevIndex + 1);
  };

  useEffect(() => {
    intervalRef.current = setInterval(slideNext, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      if (transitionEnabled) {
        sliderRef.current.style.transition = 'transform 0.5s ease-in-out';
      } else {
        sliderRef.current.style.transition = 'none';
      }
      // Logika pergeseran untuk desktop (fixed width)
      const cardWidth = 340; // Lebar kartu (320px) + total margin (20px)
      const offset = `calc(-${cardWidth / 2}px - ${index * cardWidth}px)`;
      
      // Logika pergeseran untuk mobile (percentage)
      const mobileOffset = `translateX(-${index * 100}%)`;

      // Terapkan style yang berbeda berdasarkan ukuran layar
      if (window.innerWidth > 1024) {
        sliderRef.current.style.transform = `translateX(${offset})`;
      } else {
        sliderRef.current.style.transform = mobileOffset;
      }
    }
  }, [index, transitionEnabled]);

  const handleTransitionEnd = () => {
    if (index >= rawTestimonials.length + 2) {
      setTransitionEnabled(false);
      setIndex(2);
    } else if (index <= 1) {
      setTransitionEnabled(false);
      setIndex(rawTestimonials.length + 1);
    }
  };

  useEffect(() => {
    if (!transitionEnabled) {
      const timer = setTimeout(() => setTransitionEnabled(true), 50);
      return () => clearTimeout(timer);
    }
  }, [transitionEnabled]);

  const goToSlide = (slideIndex) => {
    clearInterval(intervalRef.current);
    setIndex(slideIndex + 2);
    intervalRef.current = setInterval(slideNext, 6000);
  };

  return (
    <section className={styles.testimonialSection}>
      <div className={styles.header}>
        <h2>Real people getting real relief.</h2>
        <p>See what people are saying about SaaSina.</p>
      </div>

      <div className={styles.sliderContainer}>
        <div
          className={styles.slider}
          ref={sliderRef}
          onTransitionEnd={handleTransitionEnd}
        >
          {testimonials.map((item, i) => (
            // Bungkus kartu di dalam slide wrapper
            <div className={styles.slide} key={i}>
              <div
                className={styles.card}
                style={{ borderTop: `5px solid ${item.borderColor}` }}
              >
                <p>"{item.text}"</p>
                <strong>- {item.name}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.dots}>
        {rawTestimonials.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i === (index - 2 + rawTestimonials.length) % rawTestimonials.length ? styles.active : ''}`}
            onClick={() => goToSlide(i)}
          />
        ))}
      </div>
    </section>
  );
}
