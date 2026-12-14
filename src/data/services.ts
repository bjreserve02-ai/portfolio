import { ServiceItem } from '../types/portfolio';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    icon: 'globe',
    title: {
      en: 'Website and Web Application Development',
      ru: 'Разработка веб-сайтов и веб-приложений',
    },
    shortDescription: {
      en: 'Responsive corporate sites, landing pages, and interactive web apps engineered for fast loading and clean UX.',
      ru: 'Адаптивные сайты, лендинги и интерактивные веб-приложения с высокой скоростью загрузки и продуманным UX.',
    },
    fullDescription: {
      en: 'Design and development of modern frontend architectures tailored to your brand and business goals. Every build prioritizes accessibility, responsive layouts across desktop and mobile, SEO structure, and maintainable code.',
      ru: 'Проектирование и разработка современных веб-интерфейсов под задачи бизнеса. Особое внимание уделяется адаптивности, SEO-структуре, доступности и чистоте кода для дальнейшего масштабирования.',
    },
    deliverables: {
      en: [
        'Responsive UI for desktop, tablet, and mobile viewports',
        'Clean semantic HTML, modern CSS/Tailwind, and JavaScript/React',
        'SEO metadata, Open Graph tags, and performance optimization',
        'Deployment readiness for Vercel, Netlify, or custom hosting',
      ],
      ru: [
        'Адаптивный интерфейс для десктопа, планшетов и смартфонов',
        'Семантическая вёрстка, Tailwind CSS и логика на JavaScript/React',
        'Базовая SEO-оптимизация и Open Graph разметка',
        'Подготовка к публикации на Vercel, Netlify или собственном хостинге',
      ],
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'mobile-development',
    index: '02',
    icon: 'smartphone',
    title: {
      en: 'Mobile Application Development',
      ru: 'Разработка мобильных приложений',
    },
    shortDescription: {
      en: 'Cross-platform mobile products and rapid MVP apps using Flutter, Bubble, and Adalo.',
      ru: 'Кроссплатформенные мобильные приложения и быстрые MVP на базе Flutter, Bubble и Adalo.',
    },
    fullDescription: {
      en: 'Building mobile experiences ranging from custom Flutter apps to rapid no-code/low-code launches in Adalo and Bubble. Ideal for service booking, e-commerce catalogs, client portals, and early-stage product validation.',
      ru: 'Создание мобильных продуктов: от кастомной разработки на Flutter до оперативного запуска MVP на Adalo и Bubble. Отлично подходит для сервисов бронирования, каталогов, клиентских кабинетов и проверки гипотез.',
    },
    deliverables: {
      en: [
        'iOS and Android cross-platform application architecture',
        'Authentication, push notifications, and real-time data views',
        'Backend API and database connection',
        'Store submission preparation and testing checklist',
      ],
      ru: [
        'Кроссплатформенная архитектура под iOS и Android',
        'Авторизация, уведомления и экраны работы с данными',
        'Подключение внешних API и баз данных',
        'Подготовка сборок и чек-лист для публикации',
      ],
    },
    stack: ['Flutter', 'Bubble', 'Adalo', 'REST APIs'],
  },
  {
    id: 'saas-development',
    index: '03',
    icon: 'layers',
    title: {
      en: 'SaaS Platform Development',
      ru: 'Разработка SaaS-платформ',
    },
    shortDescription: {
      en: 'Multi-user web platforms with role-based dashboards, subscription logic, and clean operational workflows.',
      ru: 'Многопользовательские веб-платформы с дашбордами, ролевой моделью и гибкой логикой работы.',
    },
    fullDescription: {
      en: 'End-to-end product architecture for subscription software and internal business portals. Focused on clear dashboard ergonomics, structured data models, and seamless integration with billing and notification workflows.',
      ru: 'Проектирование и запуск SaaS-продуктов и корпоративных порталов. Упор на понятные дашборды, структурированную модель данных и интеграцию с платёжными и уведомляющими сервисами.',
    },
    deliverables: {
      en: [
        'Interactive user and admin dashboards',
        'Structured onboarding, settings, and account workflows',
        'API integrations and webhook event handling',
        'Modular component system ready for feature expansion',
      ],
      ru: [
        'Интерактивные кабинеты пользователей и администраторов',
        'Продуманные сценарии регистрации, настроек и управления',
        'Интеграция по API и обработка webhook-событий',
        'Модульная архитектура для развития функционала',
      ],
    },
    stack: ['React', 'TypeScript', 'Bubble', 'APIs', 'SaaS Architecture'],
  },
  {
    id: 'telegram-solutions',
    index: '04',
    icon: 'send',
    title: {
      en: 'Telegram Bot and Mini App Development',
      ru: 'Разработка Telegram-ботов и Mini Apps',
    },
    shortDescription: {
      en: 'Automated Telegram bots and rich WebApp Mini Apps for orders, bookings, CRM sync, and customer support.',
      ru: 'Telegram-боты и веб-приложения Mini Apps для приёма заказов, записи, интеграции с CRM и поддержки.',
    },
    fullDescription: {
      en: 'Turn Telegram into a full customer storefront, booking desk, or internal operations console. I build both command-driven bots and interactive Telegram Mini Apps connected directly to your CRM, spreadsheets, or payment flows.',
      ru: 'Превратите Telegram в полноценную витрину, систему записи или рабочий инструмент команды. Создаю как ботов, так и полноценные интерфейсы Telegram Mini Apps с синхронизацией в CRM и базы данных.',
    },
    deliverables: {
      en: [
        'Custom interactive Telegram Mini App web UI',
        'Multi-step bot flows, inline keyboards, and notifications',
        'Automated lead capture into CRM or Google Sheets',
        'Admin broadcast and order status management tools',
      ],
      ru: [
        'Веб-интерфейс Telegram Mini App с адаптивным дизайном',
        'Сценарии бота, inline-меню и мгновенные уведомления',
        'Автоматическая передача заявок в CRM или таблицы',
        'Инструменты управления заказами и статусами',
      ],
    },
    stack: ['Telegram Bot API', 'Telegram Mini Apps', 'JavaScript', 'n8n'],
  },
  {
    id: 'business-automation',
    index: '05',
    icon: 'workflow',
    title: {
      en: 'Business Process Automation',
      ru: 'Автоматизация бизнес-процессов',
    },
    shortDescription: {
      en: 'Eliminate manual bottlenecks by connecting lead capture, invoicing, reporting, and team alerts.',
      ru: 'Устранение ручной рутины за счёт связки заявок, отчётности, уведомлений и учёта в единую систему.',
    },
    fullDescription: {
      en: 'Audit your daily operational workflows and replace repetitive manual copying with dependable automated pipelines. Designed to reduce human error and speed up response times across sales and operations.',
      ru: 'Анализ текущих рабочих процессов и замена ручного переноса данных автоматическими сценариями. Снижает количество ошибок и ускоряет обработку обращений клиентов.',
    },
    deliverables: {
      en: [
        'Workflow mapping and bottleneck diagnosis',
        'Cross-platform API & webhook integrations',
        'Automated notifications via Telegram, Email, or CRM',
        'Clear documentation for your internal team',
      ],
      ru: [
        'Аудит текущих процессов и карта автоматизации',
        'Интеграция сервисов через API и webhooks',
        'Автоматические уведомления в Telegram, почту или CRM',
        'Понятная документация по работе сценариев',
      ],
    },
    stack: ['API Integration', 'Webhooks', 'n8n', 'CRM Sync'],
  },
  {
    id: 'pos-crm-config',
    index: '06',
    icon: 'sliders',
    title: {
      en: 'POS and CRM System Configuration',
      ru: 'Настройка POS и CRM-систем',
    },
    shortDescription: {
      en: 'Structured setup of Point-of-Sale terminals, sales pipelines, inventory catalogs, and staff permissions.',
      ru: 'Комплексная настройка кассовых POS-систем, воронок продаж в CRM, каталогов и прав доступа.',
    },
    fullDescription: {
      en: 'Practical setup and customization of POS and CRM platforms for retail, hospitality, and service businesses. Includes pipeline structuring, product catalogs, automated lead routing, and synchronization with web or Telegram channels.',
      ru: 'Практическое внедрение и настройка POS и CRM для розницы, сферы услуг и общепита. Настройка воронок сделок, номенклатуры, распределения лидов и связи с сайтом или Telegram.',
    },
    deliverables: {
      en: [
        'Sales pipeline stages, custom fields, and deal automation',
        'POS catalog structure, pricing rules, and receipt templates',
        'Role-based staff access and reporting views',
        'Integration with website forms and messaging channels',
      ],
      ru: [
        'Настройка этапов воронки, пользовательских полей и триггеров',
        'Структура каталога, прайс-листов и шаблонов в POS',
        'Разграничение прав сотрудников и настройка отчётов',
        'Подключение форм с сайта и мессенджеров',
      ],
    },
    stack: ['CRM Systems', 'POS Configuration', 'Webhooks', 'Automation'],
  },
  {
    id: 'n8n-workflows',
    index: '07',
    icon: 'gitBranch',
    title: {
      en: 'n8n Workflow Automation',
      ru: 'Автоматизация сценариев в n8n',
    },
    shortDescription: {
      en: 'Custom self-hosted or cloud n8n pipelines orchestrating APIs, AI steps, databases, and messaging.',
      ru: 'Разработка надёжных сценариев в n8n для связки API, баз данных, AI-обработки и мессенджеров.',
    },
    fullDescription: {
      en: 'Build modular, fault-tolerant n8n workflows with custom HTTP requests, data transformation nodes, error-handling branches, and AI-powered enrichment. Perfect for scalable automation without vendor lock-in.',
      ru: 'Создание модульных и отказоустойчивых сценариев в n8n с кастомными HTTP-запросами, трансформацией данных, обработкой ошибок и AI-узлами.',
    },
    deliverables: {
      en: [
        'Custom n8n workflow nodes and JavaScript data transforms',
        'Error-handling, retry logic, and alert notifications',
        'REST API, GraphQL, and webhook orchestration',
        'Exportable workflow JSON and maintenance guide',
      ],
      ru: [
        'Сборка сценариев n8n и обработка данных на JavaScript',
        'Обработка сбоев, повторные попытки и алерты при ошибках',
        'Оркестрация REST API и webhook-потоков',
        'Экспорт готовых JSON-сценариев и инструкция по поддержке',
      ],
    },
    stack: ['n8n', 'JavaScript', 'REST APIs', 'Webhooks', 'AI Nodes'],
  },
  {
    id: 'ai-video-ads',
    index: '08',
    icon: 'film',
    title: {
      en: 'AI Video and Advertising Production',
      ru: 'AI-видео и рекламный продакшн',
    },
    shortDescription: {
      en: 'High-impact promotional videos, ad creatives, and AI-assisted visual storytelling for digital campaigns.',
      ru: 'Создание рекламных видеороликов, промо-креативов и AI-визуала для цифровых кампаний.',
    },
    fullDescription: {
      en: 'Combine AI visual generation, script structuring, pacing, and motion editing to produce compelling advertising creatives for social media, product launches, and brand promotions.',
      ru: 'Сочетание AI-генерации визуала, сценарной структуры и динамичного монтажа для создания рекламных роликов под соцсети, запуски продуктов и продвижение брендов.',
    },
    deliverables: {
      en: [
        'Concept scripting and visual storyboard direction',
        'AI-generated scenes, voiceovers, and motion assets',
        'Formatted exports for Reels, TikTok, YouTube, and ad placements',
        'Iterative creative variations for campaign testing',
      ],
      ru: [
        'Сценарий и визуальная раскадровка рекламного ролика',
        'AI-генерация сцен, озвучки и графических материалов',
        'Адаптация форматов под Reels, TikTok, YouTube и рекламу',
        'Вариации креативов для тестирования гипотез',
      ],
    },
    stack: ['AI Video Production', 'AI Content Generation', 'Ad Creatives'],
  },
];
