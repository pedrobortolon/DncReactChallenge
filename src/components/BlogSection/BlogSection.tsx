import { useEffect, useState } from 'react';
import { BlogCard, type BlogCardProps } from './BlogCard';
import styles from './BlogSection.module.css';

export function BlogSection() {
  const [posts, setPosts] = useState<BlogCardProps[]>([]);

  useEffect(() => {
    const fetchedPosts: BlogCardProps[] = [
      {
        title: 'Automatic Anomaly Detection in Machining Processes',
        date: 'Feb 2025',
        tags: 'Data Science, Statistical Modeling',
        description:
          'Development of an automatic anomaly detection system based on historical machining data, using statistical reference models to identify abnormal production instances.',
      },
      {
        title: 'Bitcoin as a Risk Asset or Store of Value',
        date: 'Jun 2023',
        tags: 'Quantitative Finance, Machine Learning',
        description:
          'Scientific analysis of Bitcoin’s correlation with gold and the S&P 500, investigating its behavior as a risk asset versus a store of value.',
      },
    ];

    setPosts(fetchedPosts);
  }, []);

  return (
    <section id="blog">
      <div className={styles.container}>
        <h2 className={styles.title}>Blog</h2>

        <div className={styles.cards}>
          {posts.map((post) => (
            <BlogCard
              key={post.title}
              title={post.title}
              date={post.date}
              tags={post.tags}
              description={post.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
