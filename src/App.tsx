import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LabsSection } from './components/LabsSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { RtCyberDetailsModal } from './components/RtCyberDetailsModal';
import { RtCyberFeaturedSection } from './components/RtCyberFeaturedSection';
import { SkillsSection } from './components/SkillsSection';
import { ConfigNoticeState, FeedbackModal } from './components/ui/FeedbackModal';
import { PORTFOLIO_CONFIG } from './config/portfolioConfig';
import { useActiveSection } from './hooks/useActiveSection';

export function App() {
  const activeSection = useActiveSection();
  const [rtCyberDetailsOpen, setRtCyberDetailsOpen] = useState(false);
  const [configNotice, setConfigNotice] = useState<ConfigNoticeState | null>(null);

  // Sync #rt-cyber-details hash for shareable/back-button navigation
  useEffect(() => {
    const syncHash = () => {
      setRtCyberDetailsOpen(window.location.hash === '#rt-cyber-details');
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const openRtCyberDetails = () => {
    setRtCyberDetailsOpen(true);
    if (window.location.hash !== '#rt-cyber-details') {
      window.history.pushState(null, '', '#rt-cyber-details');
    }
  };

  const closeRtCyberDetails = () => {
    setRtCyberDetailsOpen(false);
    if (window.location.hash === '#rt-cyber-details') {
      window.history.pushState(null, '', '#rt-cyber');
    }
  };

  const handleDownloadCv = () => {
    if (PORTFOLIO_CONFIG.cv.available) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_CONFIG.cv.filePath;
      link.download = PORTFOLIO_CONFIG.cv.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    setConfigNotice({
      isOpen: true,
      title: 'CV File Not Yet Attached',
      message:
        'Per portfolio integrity rules, no synthetic CV document is generated. Once your actual CV PDF is placed inside the project public folder, this button will trigger the direct download.',
      configKey: `PORTFOLIO_CONFIG.cv.filePath = "${PORTFOLIO_CONFIG.cv.filePath}" (available: false)`,
      instructions:
        'Place your PDF at public/cv/Thanseem_Ahamed_CV.pdf and set cv.available to true in src/config/portfolioConfig.ts.',
    });
  };

  const handleUnconfiguredRepo = (projectTitle = 'RT CYBER – Networking Toolkit') => {
    setConfigNotice({
      isOpen: true,
      title: `${projectTitle} Repository URL`,
      message:
        'No GitHub repository URL has been configured yet. Placeholder URLs are not fabricated; configure your verified repository link when ready to publish.',
      configKey: 'PORTFOLIO_CONFIG.projects.rtCyberGithubUrl',
      instructions:
        'Add your verified repository URL in src/config/portfolioConfig.ts or src/data/projects.ts.',
    });
  };

  const handleUnconfiguredProfile = (platform: 'GitHub' | 'LinkedIn') => {
    const configKey =
      platform === 'GitHub'
        ? 'PORTFOLIO_CONFIG.contact.githubUrl'
        : 'PORTFOLIO_CONFIG.contact.linkedinUrl';

    setConfigNotice({
      isOpen: true,
      title: `${platform} Profile URL Not Configured`,
      message: `Your ${platform} profile link is currently using a safe configurable placeholder so no inaccurate social links are published.`,
      configKey,
      instructions: `Set your verified ${platform} profile URL inside src/config/portfolioConfig.ts.`,
    });
  };

  const handleExploreRtCyber = () => {
    const el = document.getElementById('rt-cyber');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080D18] text-[#E5E7EB] relative cyber-grid-bg">
      {/* Skip to content link for accessibility */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#00E5FF] focus:text-[#080D18] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onDownloadCv={handleDownloadCv} />

      <main>
        <HeroSection
          onDownloadCv={handleDownloadCv}
          onExploreRtCyber={handleExploreRtCyber}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onOpenRtCyberDetails={openRtCyberDetails}
          onUnconfiguredRepo={handleUnconfiguredRepo}
        />
        <RtCyberFeaturedSection
          onOpenDetails={openRtCyberDetails}
          onUnconfiguredRepo={() => handleUnconfiguredRepo('RT CYBER – Networking Toolkit')}
        />
        <LabsSection />
        <RoadmapSection />
        <ContactSection onUnconfiguredProfile={handleUnconfiguredProfile} />
      </main>

      <Footer />

      <RtCyberDetailsModal
        isOpen={rtCyberDetailsOpen}
        onClose={closeRtCyberDetails}
        onUnconfiguredRepo={() => handleUnconfiguredRepo('RT CYBER – Networking Toolkit')}
      />

      <FeedbackModal
        notice={configNotice}
        onClose={() => setConfigNotice(null)}
      />
    </div>
  );
}

export default App;
