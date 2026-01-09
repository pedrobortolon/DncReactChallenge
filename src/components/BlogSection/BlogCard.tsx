import styles from './BlogCard.module.css'

export type BlogCardProps = {
  title: string;
  date: string;
  tags: string;
  description: string;
};

export function BlogCard(props: BlogCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.h3}>{props.title}</h3>
      <span className={styles.span}>{props.date} | {props.tags}</span>
      <p className={styles.p}>{props.description}</p>
    </article>
  );
}
