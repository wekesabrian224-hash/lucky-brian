import { useCallback, useEffect, useState } from 'react';
import { CodeRain } from './components/CodeRain';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileQuickNav } from './components/MobileQuickNav';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ValuesSection } from './components/ValuesSection';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = ['about', 'values', 'projects', 'skills', 'experience', 'contact'] as const;
const CODE_RAIN_STORAGE_KEY = 'portfolio-code-rain';

function getInitialCodeRain(): boolean {
  try {
    const saved = localStorage.getItem(CODE_RAIN_STORAGE_KEY);
    if (saved === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [codeRainEnabled, setCodeRainEnabled] = useState<boolean>(getInitialCodeRain);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  useScrollReveal();

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    try {
      localStorage.setItem(CODE_RAIN_STORAGE_KEY, String(codeRainEnabled));
    } catch {
      // Ignore storage access errors
    }
  }, [codeRainEnabled]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleCodeRain = useCallback(() => {
    setCodeRainEnabled((prev) => !prev);
  }, []);

  return (
    <>
      <CodeRain enabled={codeRainEnabled} theme={theme} />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        handle={portfolioData.profile.handle}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        codeRainEnabled={codeRainEnabled}
        onToggleCodeRain={toggleCodeRain}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <main id="main-content">
        <HeroSection profile={portfolioData.profile} />
        <ValuesSection values={portfolioData.values} />
        <ProjectsSection projects={portfolioData.projects} />
        <SkillsSection categories={portfolioData.skillCategories} />
        <ExperienceSection items={portfolioData.experience} />
        <ContactSection
          profile={portfolioData.profile}
          contact={portfolioData.contact}
        />
      </main>

      <Footer name={portfolioData.profile.name} />

      <MobileQuickNav activeSection={activeSection} />

      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNotify={setToastMessage}
        profile={portfolioData.profile}
        projects={portfolioData.projects}
        theme={theme}
        onToggleTheme={toggleTheme}
        codeRainEnabled={codeRainEnabled}
        onToggleCodeRain={toggleCodeRain}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default App;
