import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import ResumePreviewModal from '@/components/ResumePreviewModal';
import ScrollProgress from '@/components/ScrollProgress';
import FloatingElements from '@/components/FloatingElements';
import MouseSpotlight from '@/components/MouseSpotlight';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import GlowingDivider from '@/components/GlowingDivider';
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
  '@graph': [
    {
      '@type': 'Person',
      name: 'Naveen R',
      jobTitle: 'AI Engineer | Full-Stack Developer',
      url: 'https://naveenr-portfolio-nine.vercel.app',
      email: 'naveenr.aidev@gmail.com',
      sameAs: [
        'https://github.com/Naveen-671',
        'https://www.linkedin.com/in/naveen-r-dev/',
        'https://huggingface.co/Naveen671',
        'https://leetcode.com/u/TPzIqmrcK5/',
        'https://geeksforgeeks.org/user/naveenr09bgm/',
      ],
    },
    {
      '@type': 'ScholarlyArticle',
      name: 'Collaborative Web Designing Platform Using Liveblocks',
      author: { '@type': 'Person', name: 'Naveen R' },
      publisher: { '@type': 'Organization', name: 'IJRASET' },
      description: 'Research paper on real-time collaborative design with live cursors, presence awareness, and AI-assisted code generation.',
    },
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
    <ScrollProgress />
    <Navbar />
    <ResumePreviewModal />
    <MouseSpotlight />
    <FloatingElements />
    <main className="relative z-10">
      <HeroSection />
      <GlowingDivider />
      <AboutSection />
      <GlowingDivider />
      <MetricsStrip />
      <GlowingDivider />
      <ProjectsSection />
      <GlowingDivider />
      <SkillsSection />
      <GlowingDivider />
      <ExperienceSection />
      <GlowingDivider />
      <EducationSection />
      <GlowingDivider />
      <GitHubSection />
      <GlowingDivider />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Index;
