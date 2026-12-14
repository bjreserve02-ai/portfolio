import { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web-development',
    title: {
      en: 'Web Development',
      ru: 'Веб-разработка',
    },
    subtitle: {
      en: 'Semantic markup, responsive styling, and interactive client interfaces',
      ru: 'Семантическая вёрстка, адаптивные стили и интерактивные интерфейсы',
    },
    skills: [
      {
        name: { en: 'HTML', ru: 'HTML' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Semantic structure, accessibility, and SEO markup',
          ru: 'Семантическая структура, доступность и SEO-разметка',
        },
      },
      {
        name: { en: 'CSS', ru: 'CSS' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Responsive grids, modern layouts, and Tailwind CSS',
          ru: 'Адаптивные сетки, современные раскладки и Tailwind CSS',
        },
      },
      {
        name: { en: 'JavaScript', ru: 'JavaScript' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Interactive UI logic, async APIs, and modular code',
          ru: 'Интерактивная логика, работа с API и модульный код',
        },
      },
      {
        name: { en: 'Frontend Development', ru: 'Frontend-разработка' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Component systems, React, TypeScript, and state flow',
          ru: 'Компонентный подход, React, TypeScript и управление состоянием',
        },
      },
    ],
  },
  {
    id: 'mobile-development',
    title: {
      en: 'Mobile Development',
      ru: 'Мобильная разработка',
    },
    subtitle: {
      en: 'Cross-platform mobile apps and rapid MVP product launches',
      ru: 'Кроссплатформенные приложения и быстрый запуск MVP',
    },
    skills: [
      {
        name: { en: 'Flutter', ru: 'Flutter' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Cross-platform iOS & Android interfaces and app logic',
          ru: 'Кроссплатформенные интерфейсы и логика для iOS и Android',
        },
      },
      {
        name: { en: 'Bubble', ru: 'Bubble' },
        focus: 'production',
        segments: 4,
        context: {
          en: 'Full-stack web apps, SaaS workflows, and rapid MVPs',
          ru: 'Полноценные веб-приложения, SaaS-логика и быстрые MVP',
        },
      },
      {
        name: { en: 'Adalo', ru: 'Adalo' },
        focus: 'production',
        segments: 4,
        context: {
          en: 'Rapid mobile app prototypes and booking experiences',
          ru: 'Быстрая сборка мобильных приложений и сервисов записи',
        },
      },
    ],
  },
  {
    id: 'automation',
    title: {
      en: 'Automation',
      ru: 'Автоматизация',
    },
    subtitle: {
      en: 'Connecting apps, APIs, and internal workflows to run automatically',
      ru: 'Связка сервисов, API и внутренних процессов в единые сценарии',
    },
    skills: [
      {
        name: { en: 'n8n', ru: 'n8n' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Multi-step workflow orchestration, webhooks, and custom nodes',
          ru: 'Сложные сценарии автоматизации, вебхуки и кастомные узлы',
        },
      },
      {
        name: { en: 'Business Process Automation', ru: 'Автоматизация бизнес-процессов' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Lead routing, order pipelines, notifications, and reporting',
          ru: 'Маршрутизация лидов, обработка заказов, отчёты и уведомления',
        },
      },
      {
        name: { en: 'API Integration', ru: 'API-интеграции' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'REST APIs, webhooks, data mapping, and authentication flows',
          ru: 'REST API, вебхуки, трансформация данных и авторизация',
        },
      },
    ],
  },
  {
    id: 'digital-solutions',
    title: {
      en: 'Digital Solutions',
      ru: 'Цифровые решения',
    },
    subtitle: {
      en: 'Commercial platforms, messaging ecosystems, and operational software',
      ru: 'Коммерческие платформы, экосистемы мессенджеров и бизнес-системы',
    },
    skills: [
      {
        name: { en: 'SaaS', ru: 'SaaS' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Subscription portals, dashboards, and multi-user workflows',
          ru: 'Подписочные сервисы, аналитические панели и роли доступа',
        },
      },
      {
        name: { en: 'Telegram Bots', ru: 'Telegram-боты' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Interactive menus, CRM sync, and automated client support',
          ru: 'Интерактивные сценарии, связь с CRM и поддержка клиентов',
        },
      },
      {
        name: { en: 'Telegram Mini Apps', ru: 'Telegram Mini Apps' },
        focus: 'core',
        segments: 5,
        context: {
          en: 'Embedded web storefronts, catalogs, and checkout experiences',
          ru: 'Встроенные веб-витрины, каталоги и приём заказов внутри Telegram',
        },
      },
      {
        name: { en: 'POS', ru: 'POS-системы' },
        focus: 'production',
        segments: 4,
        context: {
          en: 'Point-of-Sale setup, product catalogs, and inventory sync',
          ru: 'Настройка кассовых терминалов, каталогов и складского учёта',
        },
      },
      {
        name: { en: 'CRM', ru: 'CRM-системы' },
        focus: 'production',
        segments: 4,
        context: {
          en: 'Pipeline architecture, deal triggers, and omnichannel leads',
          ru: 'Воронки продаж, триггеры сделок и учёт обращений',
        },
      },
    ],
  },
  {
    id: 'ai-solutions',
    title: {
      en: 'AI Solutions',
      ru: 'AI-решения',
    },
    subtitle: {
      en: 'Practical AI workflows for creative production and marketing assets',
      ru: 'Прикладное использование AI для контента и рекламного продакшна',
    },
    skills: [
      {
        name: { en: 'AI Content Generation', ru: 'AI-генерация контента' },
        focus: 'specialized',
        segments: 4,
        context: {
          en: 'Automated copy, product descriptions, and structured assets',
          ru: 'Автоматизация текстов, описаний и маркетинговых материалов',
        },
      },
      {
        name: { en: 'AI Video Production', ru: 'AI-видеопродакшн' },
        focus: 'specialized',
        segments: 4,
        context: {
          en: 'Promotional ad creatives, AI storyboarding, and video editing',
          ru: 'Рекламные видеоролики, AI-раскадровка и финальный монтаж',
        },
      },
    ],
  },
];
