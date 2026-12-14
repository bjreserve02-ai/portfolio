import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Film,
  GitBranch,
  Globe,
  Layers,
  Send,
  Sliders,
  Smartphone,
  Workflow,
  X,
} from 'lucide-react';
import { Language, ServiceIconKey, ServiceItem } from '../types/portfolio';
import { TranslationSchema } from '../data/translations';
import { SERVICES_DATA } from '../data/services';

interface ServicesSectionProps {
  language: Language;
  t: TranslationSchema;
  onInquireService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  send: Send,
  workflow: Workflow,
  sliders: Sliders,
  gitBranch: GitBranch,
  film: Film,
};

export function ServicesSection({ language, t, onInquireService }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES_DATA[0].id);
  const [modalService, setModalService] = useState<ServiceItem | null>(null);

  const inspectedService =
    SERVICES_DATA.find((service) => service.id === activeServiceId) ?? SERVICES_DATA[0];

  useEffect(() => {
    if (!modalService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalService]);

  const InspectedIcon = SERVICE_ICONS[inspectedService.icon];
  const ModalIcon = modalService ? SERVICE_ICONS[modalService.icon] : Globe;

  return (
    <section
      id="services"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {t.services.eyebrow}
            </p>
            <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl lg:text-4xl dark:text-white">
              {t.services.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {t.services.subtitle}
            </p>
          </div>
          <p className="font-mono text-xs text-slate-400 tabular-nums dark:text-slate-500">
            01 — 08
          </p>
        </div>

        {/* Interactive Split Directory + Sticky Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: 8 Service Cards in clean 2-column architectural grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SERVICES_DATA.map((service) => {
              const IconComponent = SERVICE_ICONS[service.icon];
              const isActive = service.id === activeServiceId;
              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-150 ${
                    isActive
                      ? 'border-[#2563EB]/60 bg-[#F8FAFC] dark:border-[#3B82F6]/70 dark:bg-[#0D1526]'
                      : 'border-slate-200 bg-[#F8FAFC]/60 hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#0A101D] dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? 'border-[#2563EB] bg-[#2563EB] text-white'
                            : 'border-slate-200 bg-white text-[#2563EB] dark:border-slate-800 dark:bg-[#11192B] dark:text-[#60A5FA]'
                        }`}
                      >
                        <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-slate-500">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-base font-bold leading-snug text-slate-950 dark:text-white">
                      {service.title[language]}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                      {service.shortDescription[language]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-3.5 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveServiceId(service.id);
                        setModalService(service);
                      }}
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#2563EB] whitespace-nowrap transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
                    >
                      <span>{t.services.learnMore}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky Live Service Inspector on Desktop */}
          <aside className="hidden lg:block lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 dark:border-slate-800 dark:bg-[#0D1526]">
              <div className="flex items-center justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                    <InspectedIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {inspectedService.index}
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                      {inspectedService.title[language]}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {inspectedService.fullDescription[language]}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.services.deliverablesTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {inspectedService.deliverables[language].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.services.stackTitle}
                </h4>
                <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {inspectedService.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onInquireService(inspectedService.title[language])}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#3B82F6] dark:hover:bg-[#3B82F6]"
                >
                  <span>{t.services.requestService}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Service Detail Modal */}
      {modalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setModalService(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-[#0D1526]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <ModalIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums dark:text-slate-500">
                    {modalService.index}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-display text-xl font-bold text-slate-950 dark:text-white"
                  >
                    {modalService.title[language]}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalService(null)}
                aria-label={t.services.closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {modalService.fullDescription[language]}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.services.deliverablesTitle}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {modalService.deliverables[language].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.services.stackTitle}
              </h4>
              <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                {modalService.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalService(null)}
                className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t.services.closeModal}
              </button>
              <button
                type="button"
                onClick={() => {
                  const serviceTitle = modalService.title[language];
                  setModalService(null);
                  onInquireService(serviceTitle);
                }}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6]"
              >
                <span>{t.services.requestService}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
