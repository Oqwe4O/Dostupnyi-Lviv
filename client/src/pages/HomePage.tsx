import styles from '../styles/pages/HomePage.module.scss';
import Hero from '../components/sections/Hero.tsx';
import ExamplesCatalog from '../components/sections/ExamplesCatalog.tsx';

export function HomePage() {
  return (
    <div className={styles.page}>
      <Hero />
      <ExamplesCatalog />
    </div>
  );
}
