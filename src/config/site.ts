import { SocialLinkItem } from '../types/portfolio';

export const SITE_CONFIG = {
  name: 'Burhoniddin Jalolov',
  portraitImage: '/assets/portrait_macbook_cutout.png',
  experienceYears: '3+',
  emailAddress: 'bjreserve02@gmail.com',
  phoneNumber: '+992783692002',
  location: {
    en: 'Available for International Remote Projects',
    ru: 'Доступен для международных удалённых проектов',
  },
  seo: {
    en: {
      title: 'Burhoniddin Jalolov – Web & Mobile App Developer',
      description:
        'Portfolio of Burhoniddin Jalolov, Web and Mobile App Developer & Business Automation Specialist. Building smart apps, SaaS platforms, Telegram bots, and n8n workflows.',
    },
    ru: {
      title: 'Бурхониддин Джалолов – Разработчик веб и мобильных приложений',
      description:
        'Портфолио Бурхониддина Джалолова: разработка веб и мобильных приложений, SaaS-платформ, Telegram-ботов, автоматизация бизнес-процессов в n8n и AI-решения.',
    },
  },
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'telegram',
    label: {
      en: 'Telegram',
      ru: 'Telegram',
    },
    handle: '@bjreserve',
    href: 'https://t.me/bjreserve',
    description: {
      en: 'Fast direct messaging for project scopes and quick questions',
      ru: 'Быстрая прямая связь для обсуждения задач и сроков',
    },
  },
  {
    id: 'whatsapp',
    label: {
      en: 'WhatsApp',
      ru: 'WhatsApp',
    },
    handle: '+992783692002',
    href: 'https://wa.me/992783692002',
    description: {
      en: 'Voice or text consultation for international clients',
      ru: 'Текстовые и голосовые консультации для клиентов',
    },
  },
  {
    id: 'phone',
    label: {
      en: 'Phone',
      ru: 'Телефон',
    },
    handle: '+992783692002',
    href: 'tel:+992783692002',
    description: {
      en: 'Direct phone call for urgent inquiries and project discussions',
      ru: 'Прямой звонок для оперативного обсуждения проекта',
    },
  },
  {
    id: 'email',
    label: {
      en: 'Email',
      ru: 'Email',
    },
    handle: 'bjreserve02@gmail.com',
    href: 'mailto:bjreserve02@gmail.com',
    description: {
      en: 'Send technical specifications, briefs, or project inquiries',
      ru: 'Отправьте техническое задание или описание проекта',
    },
  },
];
