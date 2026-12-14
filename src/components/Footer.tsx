import { ArrowUp } from 'lucide-react';
import { TranslationSchema } from '../data/translations';

interface FooterProps {
  t: TranslationSchema;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] py-10 dark:border-slate-800 dark:bg-[#04070E]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-slate-950 dark:text-white">
            {t.hero.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
            © {year} {t.hero.name}. {t.footer.copyright}
          </p>

          <a
            href="#top"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:border-slate-800 dark:bg-[#0A101D] dark:text-slate-300 dark:hover:bg-[#101829]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
