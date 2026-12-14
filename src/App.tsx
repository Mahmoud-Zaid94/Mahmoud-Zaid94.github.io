import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { useReveal } from './hooks/useReveal';
import { useLanguage } from './i18n/context';
import { About } from './sections/About/About';
import { Contact } from './sections/Contact/Contact';
import { Experience } from './sections/Experience/Experience';
import { Hero } from './sections/Hero/Hero';
import { Projects } from './sections/Projects/Projects';
import { Skills } from './sections/Skills/Skills';
import styles from './App.module.scss';

export function App() {
  const { t, language } = useLanguage();
  useReveal(language);

  return (
    <>
      {/* The first thing a keyboard user reaches: jump past the navigation. */}
      <a href="#main" className={styles.skipLink}>
        {t.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className={styles.main}>
        <span id="top" />
        <Hero />
        {/* Same order as SECTION_IDS, which numbers them and builds the nav. */}
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
