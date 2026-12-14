import { Code2, Cpu, Layers, Smartphone, Workflow } from 'lucide-react';
import { Language } from '../types/portfolio';
import { TranslationSchema } from '../data/translations';
import { SKILL_CATEGORIES } from '../data/skills';

interface SkillsSectionProps {
  language: Language;
  t: TranslationSchema;
}

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  'web-development': Code2,
  'mobile-development': Smartphone,
  automation: Workflow,
  'digital-solutions': Layers,
  'ai-solutions': Cpu,
};

const BENTO_SPANS: Record<string, string> = {
  'web-development': 'lg:col-span-6',
  'digital-solutions': 'lg:col-span-6',
  'mobile-development': 'lg:col-span-4',
  automation: 'lg:col-span-4',
  'ai-solutions': 'lg:col-span-4',
};

export function SkillsSection({ language, t }: SkillsSectionProps) {
  const orderedCategories = [
    SKILL_CATEGORIES[0],
    SKILL_CATEGORIES[3],
    SKILL_CATEGORIES[1],
    SKILL_CATEGORIES[2],
    SKILL_CATEGORIES[4],
  ];

  return (
    <section
      id="skills"
      className="border-t border-slate-200/80 py-16 sm:py-20 lg:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            {t.skills.eyebrow}
          </p>
          <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl lg:text-4xl dark:text-white">
            {t.skills.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {orderedCategories.map((category) => {
            const IconComponent = CATEGORY_ICONS[category.id] ?? Code2;
            const spanClass = BENTO_SPANS[category.id] ?? 'lg:col-span-4';

            return (
              <div
                key={category.id}
                className={`flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A101D] ${spanClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                      {category.title[language]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {category.subtitle[language]}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#2563EB] dark:border-slate-800 dark:bg-[#11192B] dark:text-[#60A5FA]">
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-6 space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                  {category.skills.map((skill) => (
                    <div key={skill.name.en}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name[language]}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap dark:text-slate-400">
                          {t.skills.focusLabels[skill.focus]}
                        </span>
                      </div>

                      <div
                        aria-label={`${skill.name[language]} — ${t.skills.focusLabels[skill.focus]}`}
                        className="mt-2 grid grid-cols-5 gap-1.5"
                      >
                        {[1, 2, 3, 4, 5].map((step) => (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-colors ${
                              step <= skill.segments
                                ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
                                : 'bg-slate-200 dark:bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>

                      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        {skill.context[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
