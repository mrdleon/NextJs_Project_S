import '../styles/globals.css';
import Head from 'next/head';
import Header from '../components/general/Header';
import Footer from '../components/general/Footer';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>SaaSina - Solusi Digital</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      </Head>

      <Header />

      {/* 👇 BUAT LAPISAN BARU DI SINI 👇 */}
      <div className="page-background">
        <main className="main-content">
          <Component {...pageProps} />
        </main>
        
        <Footer className="footer-reveal" />
      </div>
    </>
  );
}

export default MyApp;