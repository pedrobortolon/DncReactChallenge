import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer} id='contact'>
      <div className={styles.socials}>
        <a
          href="https://www.instagram.com/pedro.bort"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <img src="/icons/Instagram.svg" alt="Instagram" />
        </a>
        <a
          href="https://www.linkedin.com/in/pedro-bortolon"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <img src="/icons/LinkedIn.svg" alt="LinkedIn" />
        </a>
      </div>

      <p className={styles.copy}>
        Copyright ©2020 All rights reserved
      </p>
    </footer>
  );
}
