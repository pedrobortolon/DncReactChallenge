import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { BlogSection } from './components/BlogSection/BlogSection';
import { ProjectSection } from './components/ProjectSection/ProjectSection';
import { Footer } from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Header />
        <main>
          <Hero />
          <BlogSection />
          <ProjectSection />
        </main>
      <Footer />
    </>
  );
}
