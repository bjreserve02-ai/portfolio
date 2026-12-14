import { useState } from 'react';
import { TranslationSchema } from '../data/translations';

interface AboutSectionProps {
  t: TranslationSchema;
}

export function AboutSection({ t }: AboutSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl lg:text-4xl dark:text-white">
              {t.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="space-y-3">
              {t.about.pillars.map((pillar, index) => {
                const isSelected = activeIndex === index;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`w-full rounded-2xl border p-6 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                      isSelected
                        ? 'border-[#2563EB]/60 bg-white dark:border-[#3B82F6]/60 dark:bg-[#0D1526]'
                        : 'border-slate-200 bg-white/70 hover:border-slate-300 dark:border-slate-800/80 dark:bg-[#0A101D] dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono mt-0.5 text-xs font-semibold tabular-nums transition-colors ${
                          isSelected
                            ? 'text-[#2563EB] dark:text-[#60A5FA]'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
