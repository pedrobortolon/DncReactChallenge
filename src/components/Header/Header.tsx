import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <a  className={styles.a} href="#blog">Blog</a>
        <a  className={styles.a} href="#projects">Projects</a>
        <a  className={styles.a} href="#contact">Contact</a>
      </nav>
    </header>
  );
}
