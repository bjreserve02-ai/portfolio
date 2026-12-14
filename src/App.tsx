import { useEffect, useState } from 'react';
import { Language, Theme } from './types/portfolio';
import { TRANSLATIONS } from './data/translations';
import { SITE_CONFIG } from './config/site';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('bj-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  } catch {
    return 'dark';
  }
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('bj-lang');
    if (saved === 'en' || saved === 'ru') return saved;
    return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('bj-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    const seo = SITE_CONFIG.seo[language];
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);

    try {
      window.localStorage.setItem('bj-lang', language);
    } catch {
      // Ignore storage failures
    }
  }, [language]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToContactWithSubject = (subject: string) => {
    setPrefilledSubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#04070E] dark:text-[#F1F5F9]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t}
      />

      <main>
        <HeroSection
          language={language}
          onLanguageChange={setLanguage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          t={t}
        />
        <AboutSection t={t} />
        <ServicesSection
          language={language}
          t={t}
          onInquireService={(title) => scrollToContactWithSubject(title)}
        />
        <SkillsSection language={language} t={t} />
        <ProjectsSection
          language={language}
          t={t}
          onDiscussProject={(title) =>
            scrollToContactWithSubject(
              language === 'en' ? `Similar to: ${title}` : `Похожий проект: ${title}`
            )
          }
        />
        <ExperienceSection language={language} t={t} />
        <ContactSection
          language={language}
          t={t}
          prefilledSubject={prefilledSubject}
        />
      </main>

      <Footer t={t} />
    </div>
  );
}
