import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import ResumePreviewModal from '@/components/ResumePreviewModal';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import EducationSection from '@/components/EducationSection';
import RepositoryIndex from '@/components/RepositoryIndex';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { PROFILE, PUBLICATION } from '@/data/portfolio';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      worksFor: { '@type': 'Organization', name: PROFILE.currentOrg },
      url: PROFILE.portfolioUrl,
      email: PROFILE.email,
      sameAs: [
        PROFILE.githubUrl,
        PROFILE.linkedinUrl,
        PROFILE.huggingfaceUrl,
        PROFILE.leetcodeUrl,
        PROFILE.gfgUrl,
      ],
    },
    {
      '@type': 'ScholarlyArticle',
      name: PUBLICATION.title,
      author: { '@type': 'Person', name: PROFILE.name },
      publisher: { '@type': 'Organization', name: 'IJRASET' },
      url: PUBLICATION.url,
    },
  ],
};

const Index = () => (
  <>
    <Helmet>
      <title>Naveen R — AI Automation &amp; Full-Stack Engineer</title>
      <meta
        name="description"
        content="Engineering dossier of Naveen R — AI Automation Engineer building vectorless RAG systems, multimodal document pipelines, deterministic agent workflows, and real-time web tools."
      />
      <meta property="og:title" content="Naveen R — AI Automation & Full-Stack Engineer" />
      <meta
        property="og:description"
        content="Production AI automation, vectorless RAG, multimodal CV pipelines, and full-stack developer tools."
      />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>

    <a href="#main-content" className="skip-link">
      Skip to content
    </a>

    <Navbar />
    <ResumePreviewModal />

    <main id="main-content">
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <RepositoryIndex />
      <ContactSection />
    </main>

    <Footer />
  </>
);

export default Index;
