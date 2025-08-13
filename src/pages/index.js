import Head from 'next/head';
import Hero from '../components/homepage/Hero';
import FeatureSection from '../components/homepage/FeatureSection';
import SecurityDescription from '../components/general/SecurityDescription';
import TestimonialSlider from '../components/homepage/TestimonialSlider';
import FAQAccordion from '../components/homepage/FAQAccordion';
import SlideIn from '../components/responsif/SlideIn';

export default function HomePage() {
  return (
    // <div className={styles.pageContainer}>
    <>
      <Head>
        <title>SaaSina - Solusi Digital untuk Bisnis Anda</title>
      </Head>
      {/* <main className={styles.mainContent}> */}
        <SlideIn>
          <Hero />
        </SlideIn>
        <SlideIn>
          <FeatureSection />
        </SlideIn>
        <SlideIn>
          <SecurityDescription />
        </SlideIn>
        <SlideIn>
          <TestimonialSlider />
        </SlideIn>
        <SlideIn>
          <FAQAccordion />
        </SlideIn>
      {/* </main> */}
    </>
    // </div>
  );
}