import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import ResumePreviewModal from '@/components/ResumePreviewModal';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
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
      <title>Naveen R | AI Automation &amp; Full-Stack Engineer</title>
      <meta
        name="description"
        content="Portfolio of Naveen R, AI Automation Engineer at ScalePods building AI agents, vectorless RAG pipelines, multimodal document systems, and full-stack web apps."
      />
      <meta property="og:title" content="Naveen R | AI Automation & Full-Stack Engineer" />
      <meta
        property="og:description"
        content="AI agents, document pipelines, vectorless RAG, and full-stack web tools with architecture diagrams and trade-offs."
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
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <RepositoryIndex />
      <ContactSection />
    </main>

    <Footer />
  </>
);

export default Index;
