import { ContactSection } from '@/components/contact-section';
import { ExperienceSection } from '@/components/experience-section';
import { FeaturedProjects } from '@/components/featured-projects';
import { Footer } from '@/components/footer';
import { GitHubRepos } from '@/components/github-repos';
import { Hero } from '@/components/hero';
import { Navbar } from '@/components/navbar';
import { ResumeSection } from '@/components/resume-section';
import { SkillsSection } from '@/components/skills-section';
import { ScrollProgress } from '@/components/motion';

export default function Home() {
  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <FeaturedProjects />
        <ExperienceSection />
        <SkillsSection />
        <ResumeSection />
        <GitHubRepos />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
