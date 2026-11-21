import { SectionNav } from '@/components/SectionNav';
import {
  Hero,
  About,
  Experience,
  ProjectsPreview,
  ArticlesPreview,
  Contact,
} from '@/sections';

export default function HomePage() {
  return (
    <>
      <SectionNav />
      <main id="main-content" className="w-full">
        <Hero />
        <About showAboutPageLink />
        <Experience limit={2} showAllLink />
        <ProjectsPreview />
        <ArticlesPreview />
        <Contact />
      </main>
    </>
  );
}
