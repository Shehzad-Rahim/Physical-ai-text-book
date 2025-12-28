import clsx from 'clsx';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.title} tabIndex="0" aria-label="Physical AI & Humanoid Robotics Textbook - Main Title">
          Physical AI & Humanoid Robotics Textbook
        </h1>
        <p className={clsx(styles.subtitle, styles.delay1)} tabIndex="0">
          Your comprehensive guide to building intelligent humanoid robots
        </p>
        <p className={clsx(styles.description, styles.delay2)} tabIndex="0">
          This textbook bridges the gap between artificial intelligence and physical robotics,
          focusing on the integration of AI systems with humanoid robot platforms.
          You'll learn how to create embodied intelligence that can perceive, reason, and act in the physical world.
        </p>
        <div className={clsx(styles.cta, styles.delay3)}>
          <a
            className="button button--secondary button--lg"
            href="/Physical-ai-text-book/docs/intro"
            aria-label="Start Reading - Navigate to documentation introduction"
            tabIndex="0">
            Start Reading <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title={`Physical AI & Humanoid Robotics Textbook`}
      description="Your comprehensive guide to building intelligent humanoid robots. Learn how to create embodied intelligence that can perceive, reason, and act in the physical world.">
      <HomepageHeader />
      <main>
      </main>
    </Layout>
  );
}