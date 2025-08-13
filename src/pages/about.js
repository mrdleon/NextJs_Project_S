import Head from 'next/head';
import AboutIntro from '../components/aboutpage/AboutIntro'; 
import SecurityDescription from '../components/general/SecurityDescription';
import AboutDes from '../components/aboutpage/AboutDes';
import AboutSell from '../components/aboutpage/AboutSell';
import AboutQuote from '../components/aboutpage/AboutQuote';
import SlideIn from '../components/responsif/SlideIn';

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - SaaSina</title>
        <meta name="description" content="Pelajari lebih lanjut tentang SaaSina, solusi digital terpercaya." />
      </Head>
      
      <SlideIn>
        <AboutIntro />
      </SlideIn>
      <SlideIn direction="left">
        <AboutDes />
      </SlideIn>
      <SlideIn direction="right">
        <AboutSell />
      </SlideIn>
      <SlideIn>
        <AboutQuote />
      </SlideIn>
      <SlideIn>
        <SecurityDescription />
      </SlideIn>

    </>
  );
}