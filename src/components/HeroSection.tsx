import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowRight, Code2, Cpu, Globe, Moon, Sun, Workflow } from 'lucide-react';
import { Language, Theme } from '../types/portfolio';
import { TranslationSchema } from '../data/translations';
import { SITE_CONFIG } from '../config/site';

interface HeroSectionProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  t: TranslationSchema;
}

export function HeroSection({
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  t,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pb-12 pt-6 sm:pb-16 sm:pt-8 lg:pb-20">
      {/* Subtle architectural sapphire spotlight matching studio portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.08] blur-[130px] dark:bg-[#2563EB]/[0.16]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Workspace Utility Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-end gap-4 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label={t.controls.languageLabel}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0A101D]"
            >
              <Globe className="ml-1.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`min-h-8 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                  language === 'en'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ru')}
                className={`min-h-8 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                  language === 'ru'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.controls.switchToLight : t.controls.switchToDark}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-slate-800 dark:bg-[#0A101D] dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-[#101829]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>{t.controls.themeLight}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                  <span>{t.controls.themeDark}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Asymmetric Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                {t.hero.role}
              </p>

              <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl lg:text-[4rem] lg:leading-[1.03] dark:text-white">
                {t.hero.name}
              </h1>

              <p className="font-display mt-5 max-w-2xl text-xl font-semibold leading-snug text-slate-800 [text-wrap:balance] sm:text-2xl lg:text-[1.65rem] dark:text-slate-200">
                {t.hero.slogan}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {t.hero.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-slate-700 dark:bg-[#0A101D] dark:text-white dark:hover:border-slate-600 dark:hover:bg-[#101829]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Portrait Studio Stage matching site canvas */}
          <div className="relative flex items-stretch lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] dark:border-slate-800/80 dark:bg-[#04070E]"
            >
              {/* Masked architectural grid that melts seamlessly into site background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)] dark:opacity-[0.22]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(100,116,139,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.22) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              {/* Subtle sapphire ambient glow behind portrait silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[42%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/12 blur-[85px] dark:bg-[#2563EB]/25"
              />

              {/* Concentric architectural orbital rings behind portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute left-1/2 top-[44%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 text-slate-300/60 dark:text-slate-700/45"
                fill="none"
              >
                <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1" />
                <path
                  d="M 55 200 A 145 145 0 0 1 200 55"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
              </svg>

              <div className="relative aspect-[11/12] w-full lg:h-full lg:min-h-[480px]">
                {!imageError ? (
                  <img
                    src={SITE_CONFIG.portraitImage}
                    alt={t.hero.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="relative z-10 h-full w-full object-contain object-bottom px-2 pt-5 drop-shadow-[0_18px_36px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white font-display text-2xl font-bold text-slate-900 dark:border-slate-800 dark:bg-[#0A101D] dark:text-white">
                      BJ
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {t.hero.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.hero.role}</p>
                  </div>
                )}

                {/* Seamless bottom fade matching site background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/70 to-transparent dark:from-[#04070E] dark:via-[#04070E]/75"
                />

                {/* Subtle animated tech icons */}
                <motion.div
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { y: [-4, 4, -4] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-[#2563EB] shadow-xs backdrop-blur-md dark:border-blue-400/25 dark:bg-[#0A101D]/85 dark:text-[#60A5FA]"
                >
                  <Code2 className="h-5 w-5" />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { y: [4, -4, 4] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-4 top-14 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-[#2563EB] shadow-xs backdrop-blur-md dark:border-blue-400/25 dark:bg-[#0A101D]/85 dark:text-[#60A5FA]"
                >
                  <Workflow className="h-5 w-5" />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { y: [-3, 3, -3] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-[#2563EB] shadow-xs backdrop-blur-md dark:border-blue-400/25 dark:bg-[#0A101D]/85 dark:text-[#60A5FA]"
                >
                  <Cpu className="h-5 w-5" />
                </motion.div>

                <div className="absolute bottom-4 left-4 right-16 z-20">
                  <p className="font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    {language === 'en' ? 'Software & Automation Architecture' : 'Архитектура ПО и автоматизации'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Architectural Highlights Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0A101D]">
          {t.hero.highlights.map((item) => (
            <div key={item.label} className="min-w-0 p-5 sm:p-6">
              <p className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
              <p className="font-display mt-1.5 text-base font-bold tracking-tight text-slate-950 tabular-nums sm:text-lg dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-y border-slate-200/80 bg-white/70 py-3.5 dark:border-slate-800/80 dark:bg-[#070C16]"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs text-slate-500 dark:text-slate-400">
          {[...t.hero.marqueeItems, ...t.hero.marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#2563EB] dark:text-[#3B82F6]">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
