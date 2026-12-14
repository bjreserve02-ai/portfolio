import { ProjectItem } from '../types/portfolio';

/**
 * Centralized Portfolio Projects Data
 * Edit, add, or reorder entries here to update the portfolio gallery and detail modal.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'saas-subscription-hub',
    category: 'saas',
    title: {
      en: 'MetricFlow — SaaS Operations & Billing Hub',
      ru: 'MetricFlow — SaaS-платформа учёта и подписок',
    },
    summary: {
      en: 'Multi-tenant workspace for subscription tracking, team permissions, and automated renewal alerts.',
      ru: 'Многопользовательский SaaS-интерфейс для управления подписками, правами доступа и уведомлениями.',
    },
    description: {
      en: 'A clean SaaS control panel designed for service agencies and digital teams to manage client plans, team roles, and billing schedules from a single unified workspace.',
      ru: 'Лаконичная SaaS-панель управления для сервисных компаний и команд: контроль тарифных планов, ролей сотрудников и расписания оплат в едином интерфейсе.',
    },
    challenge: {
      en: 'Replace fragmented spreadsheets with a clear interface where non-technical operators can monitor active accounts and plan renewals without clutter.',
      ru: 'Заменить разрозненные таблицы понятным интерфейсом, в котором менеджеры могут отслеживать активные аккаунты и продления без перегруза.',
    },
    solution: {
      en: 'Built modular dashboard views with React and TypeScript, role-scoped navigation, instant table filtering, and webhook-ready status updates.',
      ru: 'Реализованы модульные экраны на React и TypeScript, ролевая навигация, мгновенная фильтрация таблиц и интеграция уведомлений через webhooks.',
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'SaaS'],
    image: '/src/assets/images/project_saas_platform_1797243680966.jpg',
    visualVariant: 'saas',
    year: '2026',
    liveUrl: '#contact',
  },
  {
    id: 'mobile-booking-commerce',
    category: 'mobile-apps',
    title: {
      en: 'Looma — Service Booking & Commerce Mobile App',
      ru: 'Looma — Мобильное приложение для бронирования и заказов',
    },
    summary: {
      en: 'Cross-platform mobile app featuring instant slot scheduling, service catalogs, and order history.',
      ru: 'Кроссплатформенное мобильное приложение с онлайн-записью, каталогом услуг и историей заказов.',
    },
    description: {
      en: 'A mobile client application built for hospitality and wellness providers, allowing customers to browse services, book time slots, and manage upcoming visits on iOS and Android.',
      ru: 'Мобильное приложение для сферы услуг и гостеприимства: просмотр каталога, выбор удобного времени записи и управление текущими бронированиями на iOS и Android.',
    },
    challenge: {
      en: 'Deliver a smooth mobile booking journey with minimal taps while keeping availability synced with the business backend.',
      ru: 'Сделать процесс записи максимально быстрым в несколько касаний с синхронизацией свободных слотов с учётной системой.',
    },
    solution: {
      en: 'Architected clean card-driven mobile screens in Flutter paired with REST API endpoints for real-time schedule checks and booking confirmations.',
      ru: 'Спроектированы понятные экраны на Flutter с подключением REST API для проверки доступного времени и мгновенного подтверждения записи.',
    },
    technologies: ['Flutter', 'Dart', 'REST API', 'Mobile UI', 'Push Notifications'],
    image: '/src/assets/images/project_mobile_app_1797243680925.jpg',
    visualVariant: 'mobile',
    year: '2025',
    liveUrl: '#contact',
  },
  {
    id: 'n8n-crm-pos-pipeline',
    category: 'automation',
    title: {
      en: 'OmniSync — n8n CRM, POS & Lead Automation Engine',
      ru: 'OmniSync — Автоматизация CRM, POS и заявок в n8n',
    },
    summary: {
      en: 'Automated n8n pipeline connecting website forms, Telegram inquiries, CRM stages, and POS orders.',
      ru: 'Автоматический конвейер в n8n, связывающий формы сайта, обращения в Telegram, CRM-воронку и POS.',
    },
    description: {
      en: 'An end-to-end business automation system that captures incoming customer requests from multiple channels, normalizes contact data, creates CRM deals, and dispatches instant team notifications.',
      ru: 'Система сквозной автоматизации, которая собирает входящие заявки с разных каналов, проверяет дубликаты, создаёт сделки в CRM и отправляет уведомления менеджерам.',
    },
    challenge: {
      en: 'Eliminate manual copy-pasting between website leads, messenger chats, and the internal CRM and POS records.',
      ru: 'Устранить ручной перенос контактов и заказов между сайтом, мессенджерами, CRM-системой и кассовым учётом.',
    },
    solution: {
      en: 'Designed fault-tolerant n8n workflows with webhook listeners, JavaScript data transformation nodes, error-alert branches, and bidirectional API sync.',
      ru: 'Разработаны отказоустойчивые сценарии в n8n с webhook-триггерами, трансформацией данных на JavaScript, контролем ошибок и двусторонней синхронизацией.',
    },
    technologies: ['n8n', 'Webhooks', 'JavaScript', 'CRM API', 'POS Integration'],
    image: '/src/assets/images/project_automation_system_1797243683466.jpg',
    visualVariant: 'automation',
    year: '2026',
    liveUrl: '#contact',
  },
  {
    id: 'telegram-concierge-miniapp',
    category: 'telegram',
    title: {
      en: 'SwiftOrder — Telegram Mini App Storefront & Bot',
      ru: 'SwiftOrder — Telegram Mini App витрина и бот',
    },
    summary: {
      en: 'Interactive Telegram Mini App enabling catalog browsing, cart checkout, and live order status updates.',
      ru: 'Интерактивный Telegram Mini App для выбора товаров, оформления заказа и отслеживания статуса.',
    },
    description: {
      en: 'A native-feeling ordering experience running directly inside Telegram, eliminating external registration friction and syncing every order directly with staff notifications.',
      ru: 'Удобная веб-витрина прямо внутри Telegram без необходимости отдельной регистрации: быстрый выбор позиций, оформление заказа и моментальное уведомление персонала.',
    },
    challenge: {
      en: 'Provide a fast, dark-and-light adaptive storefront inside Telegram WebView that works seamlessly on mobile data connections.',
      ru: 'Обеспечить быструю работу интерфейса внутри Telegram WebView с поддержкой тем оформления и минимальным весом страниц.',
    },
    solution: {
      en: 'Combined a lightweight React Mini App frontend with Telegram Bot API commands and webhook notifications for instant order dispatch.',
      ru: 'Объединены лёгкий фронтенд на React с возможностями Telegram Bot API и мгновенными webhook-уведомлениями.',
    },
    technologies: ['Telegram Mini Apps', 'Telegram Bot API', 'React', 'TypeScript', 'n8n'],
    image: '/src/assets/images/project_telegram_miniapp_1797243683666.jpg',
    visualVariant: 'telegram',
    year: '2025',
    liveUrl: '#contact',
  },
  {
    id: 'ai-ad-video-pipeline',
    category: 'ai',
    title: {
      en: 'AdForge — AI Video & Creative Production Studio',
      ru: 'AdForge — AI-продакшн рекламных видеокреативов',
    },
    summary: {
      en: 'Structured AI video production workflow generating multi-format ad creatives for product launches.',
      ru: 'Системный процесс создания рекламных видеороликов с помощью AI для запусков и продвижения.',
    },
    description: {
      en: 'A repeatable creative pipeline combining AI visual generation, script pacing, voice synthesis, and commercial video editing to deliver ready-to-run advertising assets.',
      ru: 'Отлаженный продакшн-пайплайн, объединяющий AI-генерацию сцен, сценарную динамику, озвучку и монтаж для выпуска готовых рекламных креативов.',
    },
    challenge: {
      en: 'Produce consistent, brand-aligned video advertisements across vertical and widescreen placements with rapid turnaround.',
      ru: 'Создавать визуально целостные рекламные ролики под вертикальные и горизонтальные форматы в сжатые сроки.',
    },
    solution: {
      en: 'Built a storyboard-first AI production process pairing generative visual frames with clean motion typography and multi-aspect exports.',
      ru: 'Выстроен процесс от раскадровки до финального экспорта с единой визуальной стилистикой и аккуратной типографикой.',
    },
    technologies: ['AI Video Production', 'AI Content Generation', 'Storyboarding', 'Motion Editing'],
    image: '/src/assets/images/project_ai_video_studio_1797243681293.jpg',
    visualVariant: 'ai',
    year: '2026',
    liveUrl: '#contact',
  },
];
