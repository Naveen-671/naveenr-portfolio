import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MetricsStrip from '@/components/MetricsStrip';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import EducationSection from '@/components/EducationSection';
import GitHubSection from '@/components/GitHubSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Naveen R',
  jobTitle: 'AI Engineer | Full-Stack Developer',
  url: 'https://naveenr.dev',
  email: 'naveenr08012005@gmail.com',
  sameAs: [
    'https://github.com/Naveen-671',
    'https://www.linkedin.com/in/naveen-r-4413822a1/',
  ],
};

const Index = () => (
  <>
    <Helmet>
      <title>Naveen R — AI Engineer & Full-Stack Developer</title>
      <meta
        name="description"
        content="Portfolio of Naveen R — AI Engineer building intelligent web applications, RAG systems, AI agents, and full-stack developer tools."
      />
      <meta property="og:title" content="Naveen R — AI Engineer & Full-Stack Developer" />
      <meta property="og:description" content="Building AI-powered products, developer tools, and intelligent systems." />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
    <Navbar />
    <main>
      <HeroSection />
      <MetricsStrip />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <GitHubSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Index;
