import { useEffect, useState } from 'react';
import { ProjectCard, type ProjectCardProps } from './ProjectCard';
import styles from './ProjectSession.module.css';


export function ProjectSection() {
  const [projects, setPosts] = useState<ProjectCardProps[]>([]);

  useEffect(() => {
    const fetchedPosts: ProjectCardProps[] = [
      {
        title: 'Anomaly Detection for Machining Quality Control',
        year: '2025',
        description:
          'Development of an automatic quality control system using data from CNC machine controllers. The solution builds statistical reference models from previous machining processes and detects anomalies in real time, reducing the need for manual inspection.',
        image: '/images/usinagem.jpg',
      },
      {
        title: 'Cryptocurrency Price Prediction and Strategy Simulation',
        year: '2023',
        description:
          'Construction of machine learning models for Bitcoin price prediction and development of a hold/sell strategy simulator to evaluate profitability and risk of mined cryptocurrencies.',
        image: '/images/crypto.jpg',
      },
      {
        title: 'Job Shop Production Planning Optimization',
        year: '2022',
        description:
          'Joint project with ProLogIS and Fraunhofer IPT to develop production planning software for job shop factories using simulations of different strategies and optimization through genetic algorithms.',
        image: '/images/jobshop.jpg',
      },
    ];

    setPosts(fetchedPosts);
  }, []);

  return (
    <section className={styles.section} id="projects">
      <h2 className={styles.title}>Projects</h2>
      <div className={styles.list}>
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            year={project.year}
            description={project.description}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}
