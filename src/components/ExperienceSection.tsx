import { Check } from 'lucide-react';
import { Language } from '../types/portfolio';
import { TranslationSchema } from '../data/translations';
import { EXPERIENCE_DATA } from '../data/experience';

interface ExperienceSectionProps {
  language: Language;
  t: TranslationSchema;
}

export function ExperienceSection({ language, t }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 py-16 sm:py-20 lg:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                {t.experience.eyebrow}
              </p>
              <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl dark:text-white">
                {t.experience.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {t.experience.subtitle}
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {EXPERIENCE_DATA.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0A101D]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800/80">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                      {item.role[language]}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                      {item.domain[language]}
                    </p>
                  </div>
                  <p className="font-mono text-xs font-medium text-[#2563EB] tabular-nums dark:text-[#60A5FA]">
                    {item.period[language]}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  {item.summary[language]}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {item.highlights[language].map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
