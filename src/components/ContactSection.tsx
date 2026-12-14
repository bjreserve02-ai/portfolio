import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Language, SocialLinkItem } from '../types/portfolio';
import { TranslationSchema } from '../data/translations';
import { SITE_CONFIG, SOCIAL_LINKS } from '../config/site';

interface ContactSectionProps {
  language: Language;
  t: TranslationSchema;
  prefilledSubject: string;
}

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormFields, string>>;

const SOCIAL_ICONS: Record<SocialLinkItem['id'], typeof Mail> = {
  telegram: Send,
  whatsapp: MessageCircle,
  phone: Phone,
  email: Mail,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ language, t, prefilledSubject }: ContactSectionProps) {
  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<{ message: string; showFallback: boolean } | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<FormFields | null>(null);

  const telegramHref =
    SOCIAL_LINKS.find((item) => item.id === 'telegram')?.href ?? 'https://t.me/bjreserve';

  useEffect(() => {
    if (prefilledSubject) {
      setFields((prev) => ({ ...prev, subject: prefilledSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
      setSubmitError(null);
      setSubmitState('idle');
    }
  }, [prefilledSubject]);

  const validate = (values: FormFields): FormErrors => {
    const nextErrors: FormErrors = {};
    const errCopy = t.contact.form.errors;

    if (!values.name.trim()) {
      nextErrors.name = errCopy.nameRequired;
    } else if (values.name.trim().length < 2) {
      nextErrors.name = errCopy.nameMin;
    }

    if (!values.email.trim()) {
      nextErrors.email = errCopy.emailRequired;
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = errCopy.emailInvalid;
    }

    if (!values.subject.trim()) {
      nextErrors.subject = errCopy.subjectRequired;
    }

    if (!values.message.trim()) {
      nextErrors.message = errCopy.messageRequired;
    } else if (values.message.trim().length < 15) {
      nextErrors.message = errCopy.messageMin;
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === 'error') {
      setSubmitState('idle');
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError({ message: t.contact.form.errorBanner, showFallback: false });
      setSubmitState('error');
      return;
    }

    const payload: FormFields = {
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    };

    setErrors({});
    setSubmitError(null);
    setSubmitState('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          language,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        if (response.status === 503 || data?.code === 'TELEGRAM_NOT_CONFIGURED') {
          setSubmitError({ message: t.contact.form.errorNotConfigured, showFallback: true });
        } else if (response.status === 429 || data?.code === 'RATE_LIMITED') {
          setSubmitError({ message: t.contact.form.errorRateLimit, showFallback: true });
        } else if (response.status === 400 || data?.code === 'VALIDATION_ERROR') {
          setSubmitError({ message: t.contact.form.errorBanner, showFallback: false });
        } else {
          setSubmitError({ message: t.contact.form.errorSendFailed, showFallback: true });
        }
        setSubmitState('error');
        return;
      }

      setSubmittedPayload(payload);
      setSubmitState('success');
      setFields({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitError({ message: t.contact.form.errorSendFailed, showFallback: true });
      setSubmitState('error');
    }
  };

  const buildMailtoHref = (payload: FormFields) => {
    const subject = encodeURIComponent(payload.subject);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
    );
    return `mailto:${SITE_CONFIG.emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl lg:text-4xl dark:text-white">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              {t.contact.directChannelsTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.contact.directChannelsSubtitle}
            </p>

            <div className="mt-6 space-y-3">
              {SOCIAL_LINKS.map((channel) => {
                const IconComponent = SOCIAL_ICONS[channel.id];
                const isDirectProtocol = channel.id === 'email' || channel.id === 'phone';
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={isDirectProtocol ? undefined : '_blank'}
                    rel={isDirectProtocol ? undefined : 'noopener noreferrer'}
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-slate-800 dark:bg-[#0A101D] dark:hover:border-slate-700 dark:hover:bg-[#0F172A]"
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#2563EB] dark:border-slate-800 dark:bg-[#11192B] dark:text-[#60A5FA]">
                        <IconComponent className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-950 dark:text-white">
                          {channel.label[language]}
                        </p>
                        <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                          {channel.handle}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {channel.description[language]}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:text-slate-500 dark:group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0A101D]">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {t.contact.form.title}
              </h3>

              {submitState === 'success' && submittedPayload ? (
                <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-50 p-6 dark:border-emerald-500/25 dark:bg-emerald-950/30">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-950 dark:text-white">
                        {t.contact.form.successTitle}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {t.contact.form.successBody}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitState('idle');
                            setSubmittedPayload(null);
                          }}
                          className="min-h-10 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6]"
                        >
                          {t.contact.form.sendAnother}
                        </button>
                        <a
                          href={telegramHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#11192B] dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.contact.form.openTelegram}</span>
                        </a>
                        <a
                          href={buildMailtoHref(submittedPayload)}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#11192B] dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.contact.form.openEmailApp}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {submitState === 'error' && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-500/30 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-300"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <div className="space-y-2.5">
                          <p className="leading-relaxed">
                            {submitError?.message ?? t.contact.form.errorBanner}
                          </p>
                          {submitError?.showFallback && (
                            <div className="flex flex-wrap items-center gap-2.5">
                              <a
                                href={telegramHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                              >
                                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.contact.form.openTelegram}</span>
                              </a>
                              <a
                                href={buildMailtoHref({
                                  name: fields.name.trim(),
                                  email: fields.email.trim(),
                                  subject: fields.subject.trim(),
                                  message: fields.message.trim(),
                                })}
                                className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-rose-500/30 dark:bg-[#11192B] dark:text-slate-200 dark:hover:bg-slate-800"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.contact.form.openEmailApp}</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={fields.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-1.5 block min-h-11 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] dark:bg-[#0D1526] dark:text-white dark:placeholder:text-slate-500 ${
                          errors.name
                            ? 'border-rose-500 dark:border-rose-500'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={t.contact.form.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-1.5 block min-h-11 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] dark:bg-[#0D1526] dark:text-white dark:placeholder:text-slate-500 ${
                          errors.email
                            ? 'border-rose-500 dark:border-rose-500'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.contact.form.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={fields.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      placeholder={t.contact.form.subjectPlaceholder}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`mt-1.5 block min-h-11 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] dark:bg-[#0D1526] dark:text-white dark:placeholder:text-slate-500 ${
                        errors.subject
                          ? 'border-rose-500 dark:border-rose-500'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={fields.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-1.5 block w-full resize-y rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] dark:bg-[#0D1526] dark:text-white dark:placeholder:text-slate-500 ${
                        errors.message
                          ? 'border-rose-500 dark:border-rose-500'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto dark:hover:bg-[#3B82F6]"
                  >
                    {submitState === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>{t.contact.form.submitSending}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{t.contact.form.submitIdle}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
