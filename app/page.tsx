import { ContactSection } from '@/components/contact-section';
import { ExperienceSection } from '@/components/experience-section';
import { FeaturedProjects } from '@/components/featured-projects';
import { Footer } from '@/components/footer';
import { GitHubRepos } from '@/components/github-repos';
import { Hero } from '@/components/hero';
import { Navbar } from '@/components/navbar';
import { ResumeSection } from '@/components/resume-section';
import { SkillsSection } from '@/components/skills-section';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProjects />
        <GitHubRepos />
        <ExperienceSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
