import styles from './ProjectCard.module.css'

export type ProjectCardProps = {
  title: string;
  year: string;
  description: string;
  image: string;
};

export function ProjectCard({
  title,
  year,
  description,
  image,
}: ProjectCardProps) {
  return (
    <article className={styles.projectCard}>
      <img
        src={image}
        alt={title}
        className={styles.projectImage}
      />

      <div className={styles.projectContent}>
        <h3 className={styles.projectTitle}>{title}</h3>

        <div className={styles.projectMeta}>
          <span className={styles.projectYear}>{year}</span>
        </div>

        <p className={styles.projectDescription}>{description}</p>
      </div>
    </article>
  );
}
