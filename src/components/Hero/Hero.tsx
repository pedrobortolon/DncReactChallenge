import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.section}>
      <h1 className={styles.h1}>
        Hello, I am Pedro Bortolon<br />
        Backend developer and Data Scientist
      </h1>

      <p className={styles.p}>
        Hello, my name is Pedro Bortolon. I am a Control and Automation Engineering student focused on data science and machine learning.<br />
        <br />
        My main project involves automatic anomaly detection in machining processes using statistical models built from historical data.
        I have also worked with time series analysis and machine learning applied to financial data.<br />
        <br />
        I am looking for opportunities where I can apply data-driven methods to real engineering problems and continue developing my technical skills.
      </p>

      <a
        href="/cv_PedroBortolon_dev.pdf"
        download
        className={styles.downloadButton}
      >Download résumé</a>
    </section>
  );
}
