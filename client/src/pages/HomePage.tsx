import styles from '../styles/pages/HomePage.module.css';
import Hero from '../components/sections/Hero.tsx';
import ExamplesCatalog from '../components/sections/ExamplesCatalog.tsx';

export function HomePage() {
  return (
    <main className={styles.page}>
      <Hero />
      <ExamplesCatalog />
    </main>
  );
}
