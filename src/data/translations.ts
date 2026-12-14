import { Language, ProjectCategoryId, SkillFocusTier } from '../types/portfolio';

export interface TranslationSchema {
  nav: {
    about: string;
    services: string;
    skills: string;
    projects: string;
    experience: string;
    contactCta: string;
    menuOpen: string;
    menuClose: string;
  };
  controls: {
    languageLabel: string;
    themeLight: string;
    themeDark: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    name: string;
    role: string;
    slogan: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    highlights: {
      label: string;
      value: string;
    }[];
    marqueeItems: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    pillars: {
      title: string;
      description: string;
    }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    learnMore: string;
    deliverablesTitle: string;
    stackTitle: string;
    requestService: string;
    closeModal: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    focusLabels: Record<SkillFocusTier, string>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categories: Record<ProjectCategoryId, string>;
    viewDetails: string;
    emptyState: string;
    resetFilter: string;
    modal: {
      overview: string;
      challenge: string;
      solution: string;
      technologies: string;
      discussSimilar: string;
      livePreview: string;
      sourceCode: string;
      close: string;
    };
  };
  experience: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    directChannelsTitle: string;
    directChannelsSubtitle: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitIdle: string;
      submitSending: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      openEmailApp: string;
      openTelegram: string;
      errorBanner: string;
      errorNotConfigured: string;
      errorRateLimit: string;
      errorSendFailed: string;
      errors: {
        nameRequired: string;
        nameMin: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        messageRequired: string;
        messageMin: string;
      };
    };
  };
  footer: {
    tagline: string;
    copyright: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contactCta: 'Contact Me',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    controls: {
      languageLabel: 'Language',
      themeLight: 'Light',
      themeDark: 'Dark',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
    },
    hero: {
      name: 'Burhoniddin Jalolov',
      role: 'Web and Mobile App Developer',
      slogan: 'Building Smart Apps and Automating Businesses.',
      intro:
        '3+ years turning business ideas into reliable websites, mobile applications, SaaS products, Telegram solutions, and automated n8n workflows.',
      primaryCta: 'View My Projects',
      secondaryCta: 'Contact Me',
      portraitAlt: 'Studio portrait of Burhoniddin Jalolov, Web and Mobile App Developer',
      highlights: [
        { label: 'Experience', value: '3+ Years' },
        { label: 'Core Focus', value: 'Web, Mobile & SaaS' },
        { label: 'Automation', value: 'n8n, POS, CRM & APIs' },
        { label: 'Engagement', value: 'Direct & Remote Clients' },
      ],
      marqueeItems: [
        'Frontend Development',
        'Mobile Applications',
        'SaaS Platforms',
        'Telegram Mini Apps',
        'n8n Workflow Automation',
        'POS & CRM Configuration',
        'AI Video Production',
      ],
    },
    about: {
      eyebrow: 'About Me',
      heading: 'Transforming business ideas into practical digital products',
      paragraphs: [
        'I am Burhoniddin Jalolov, an IT Specialist, Web and Mobile App Developer, and Business Automation Specialist with over 3 years of hands-on experience building digital products for businesses and founders.',
        'My work bridges user-facing interfaces and operational systems. From responsive websites and cross-platform mobile apps to multi-tenant SaaS tools, Telegram bots, and n8n automation pipelines, I focus on clean architecture that solves real operational bottlenecks.',
        'Whether configuring POS and CRM infrastructure for retail teams or producing AI-assisted video creatives for growth campaigns, I deliver dependable solutions tailored for international clients through direct collaboration.',
      ],
      pillars: [
        {
          title: 'Product Engineering',
          description:
            'Responsive web interfaces, mobile applications, and SaaS platforms designed for clarity, speed, and everyday usability.',
        },
        {
          title: 'Workflow Automation',
          description:
            'Connecting CRM, POS, Telegram, and third-party APIs with n8n so teams eliminate repetitive manual data entry.',
        },
        {
          title: 'AI Creative Production',
          description:
            'Structured AI content generation and advertising video workflows tailored for modern digital marketing teams.',
        },
      ],
    },
    services: {
      eyebrow: 'Services',
      heading: 'End-to-end digital engineering and business automation',
      subtitle:
        'Modular services designed to take a concept from initial architecture to deployed product and automated operations.',
      learnMore: 'Learn More',
      deliverablesTitle: 'Key Deliverables',
      stackTitle: 'Tools & Technologies',
      requestService: 'Discuss This Service',
      closeModal: 'Close details',
    },
    skills: {
      eyebrow: 'Skills & Technologies',
      heading: 'Technical capabilities organized by discipline',
      subtitle:
        'Tools and platforms I work with across web, mobile, automation, business systems, and AI production.',
      focusLabels: {
        core: 'Core Focus',
        production: 'Production Stack',
        specialized: 'Specialized Tooling',
      },
    },
    projects: {
      eyebrow: 'Portfolio',
      heading: 'Selected projects across web, mobile, and automation',
      subtitle:
        'Representative builds showcasing interface design, mobile apps, Telegram ecosystems, n8n workflows, and AI media pipelines.',
      categories: {
        all: 'All Projects',
        websites: 'Websites',
        'web-apps': 'Web Applications',
        'mobile-apps': 'Mobile Applications',
        saas: 'SaaS Platforms',
        telegram: 'Telegram Projects',
        automation: 'Automation Systems',
        ai: 'AI Projects',
      },
      viewDetails: 'Project Details',
      emptyState: 'No projects found in this category yet.',
      resetFilter: 'Show All Projects',
      modal: {
        overview: 'Overview',
        challenge: 'Scope & Challenge',
        solution: 'Technical Solution',
        technologies: 'Technologies Used',
        discussSimilar: 'Request Similar Project',
        livePreview: 'Live Preview',
        sourceCode: 'Repository',
        close: 'Close project details',
      },
    },
    experience: {
      eyebrow: 'Experience',
      heading: '3+ years building software and automating business operations',
      subtitle:
        'A progressive background combining frontend engineering, mobile app delivery, POS/CRM systems, and workflow automation.',
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Start a conversation about your next digital product',
      subtitle:
        'Share your project goals, timeline, or automation challenge. Available for freelance contracts and direct international partnerships.',
      directChannelsTitle: 'Direct Channels',
      directChannelsSubtitle:
        'Choose your preferred platform for quick communication or project onboarding.',
      form: {
        title: 'Send a Project Inquiry',
        nameLabel: 'Your Name',
        namePlaceholder: 'Alex Morgan',
        emailLabel: 'Email Address',
        emailPlaceholder: 'alex@company.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'SaaS Platform / n8n Automation / Mobile App',
        messageLabel: 'Project Details',
        messagePlaceholder:
          'Briefly describe what you want to build, your timeline, and key requirements...',
        submitIdle: 'Send Message',
        submitSending: 'Sending to Telegram...',
        successTitle: 'Inquiry Sent to Telegram',
        successBody:
          'Thank you for reaching out. Your inquiry has been delivered directly to my Telegram, and I will review it shortly.',
        sendAnother: 'Send Another Inquiry',
        openEmailApp: 'Open in Email App',
        openTelegram: 'Message on Telegram',
        errorBanner: 'Please review the highlighted fields before submitting.',
        errorNotConfigured:
          'Automatic Telegram delivery is not configured yet on the server. You can send your inquiry directly via Telegram (@bjreserve) or Email below.',
        errorRateLimit:
          'Too many inquiries sent recently. Please wait a few minutes or message me directly on Telegram (@bjreserve).',
        errorSendFailed:
          'Could not deliver the inquiry right now. Please try again or reach out directly via Telegram (@bjreserve) or Email.',
        errors: {
          nameRequired: 'Please enter your name.',
          nameMin: 'Name should be at least 2 characters.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          subjectRequired: 'Please enter a project subject.',
          messageRequired: 'Please describe your project or inquiry.',
          messageMin: 'Please provide at least 15 characters of context.',
        },
      },
    },
    footer: {
      tagline: 'Building Smart Apps and Automating Businesses.',
      copyright: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  ru: {
    nav: {
      about: 'Обо мне',
      services: 'Услуги',
      skills: 'Навыки',
      projects: 'Проекты',
      experience: 'Опыт',
      contactCta: 'Связаться',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    controls: {
      languageLabel: 'Язык',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
      switchToLight: 'Включить светлую тему',
      switchToDark: 'Включить тёмную тему',
    },
    hero: {
      name: 'Бурхониддин Джалолов',
      role: 'Разработчик веб и мобильных приложений',
      slogan: 'Создаю умные приложения и автоматизирую бизнес.',
      intro:
        'Более 3 лет превращаю бизнес-идеи в надёжные веб-сайты, мобильные приложения, SaaS-продукты, Telegram-решения и автоматизированные сценарии в n8n.',
      primaryCta: 'Мои проекты',
      secondaryCta: 'Связаться со мной',
      portraitAlt: 'Портрет Бурхониддина Джалолова, разработчика веб и мобильных приложений',
      highlights: [
        { label: 'Опыт работы', value: '3+ года' },
        { label: 'Специализация', value: 'Web, Mobile и SaaS' },
        { label: 'Автоматизация', value: 'n8n, POS, CRM и API' },
        { label: 'Формат работы', value: 'Прямые и удалённые заказы' },
      ],
      marqueeItems: [
        'Frontend-разработка',
        'Мобильные приложения',
        'SaaS-платформы',
        'Telegram Mini Apps',
        'Автоматизация в n8n',
        'Настройка POS и CRM',
        'AI-видеопродакшн',
      ],
    },
    about: {
      eyebrow: 'Обо мне',
      heading: 'Превращаю бизнес-идеи в практичные цифровые продукты',
      paragraphs: [
        'Я Бурхониддин Джалолов — IT-специалист, разработчик веб и мобильных приложений и эксперт по автоматизации бизнес-процессов с более чем 3-летним опытом создания цифровых решений.',
        'Моя работа объединяет пользовательские интерфейсы и внутренние операционные системы: от адаптивных сайтов и кроссплатформенных мобильных приложений до SaaS-платформ, Telegram-ботов и автоматизации на базе n8n.',
        'Будь то настройка POS и CRM для команды продаж или создание AI-видеокреативов для рекламы, я выстраиваю надёжные решения для международных заказчиков в рамках прямого сотрудничества.',
      ],
      pillars: [
        {
          title: 'Разработка продуктов',
          description:
            'Адаптивные веб-интерфейсы, мобильные приложения и SaaS-сервисы с фокусом на скорость и удобство использования.',
        },
        {
          title: 'Автоматизация процессов',
          description:
            'Интеграция CRM, POS, Telegram и внешних API через n8n для устранения рутинных ручных операций.',
        },
        {
          title: 'AI-продакшн и контент',
          description:
            'Генерация контента и производство рекламных AI-видеороликов для цифрового маркетинга.',
        },
      ],
    },
    services: {
      eyebrow: 'Услуги',
      heading: 'Комплексная разработка и автоматизация бизнеса',
      subtitle:
        'Чётко структурированные направления: от проектирования архитектуры до запуска готового продукта и интеграции процессов.',
      learnMore: 'Подробнее',
      deliverablesTitle: 'Что входит в результат',
      stackTitle: 'Технологии и инструменты',
      requestService: 'Обсудить услугу',
      closeModal: 'Закрыть окно',
    },
    skills: {
      eyebrow: 'Навыки и технологии',
      heading: 'Техническая экспертиза по направлениям',
      subtitle:
        'Ключевые технологии и платформы для веб-разработки, мобильных приложений, автоматизации, бизнес-систем и AI-задач.',
      focusLabels: {
        core: 'Основной стек',
        production: 'Рабочий инструмент',
        specialized: 'Специализация',
      },
    },
    projects: {
      eyebrow: 'Портфолио',
      heading: 'Избранные проекты: веб, мобильные приложения и автоматизация',
      subtitle:
        'Реализованные концепты и решения, демонстрирующие подход к интерфейсам, мобильной разработке, Telegram, n8n и AI-медиа.',
      categories: {
        all: 'Все проекты',
        websites: 'Веб-сайты',
        'web-apps': 'Веб-приложения',
        'mobile-apps': 'Мобильные приложения',
        saas: 'SaaS-платформы',
        telegram: 'Telegram-проекты',
        automation: 'Системы автоматизации',
        ai: 'AI-проекты',
      },
      viewDetails: 'Подробнее о проекте',
      emptyState: 'В данной категории пока нет проектов.',
      resetFilter: 'Показать все проекты',
      modal: {
        overview: 'Обзор проекта',
        challenge: 'Задача и контекст',
        solution: 'Техническое решение',
        technologies: 'Использованные технологии',
        discussSimilar: 'Заказать похожий проект',
        livePreview: 'Демо-версия',
        sourceCode: 'Репозиторий',
        close: 'Закрыть карточку проекта',
      },
    },
    experience: {
      eyebrow: 'Опыт работы',
      heading: 'Более 3 лет в разработке ПО и автоматизации бизнеса',
      subtitle:
        'Практический опыт на стыке frontend-разработки, мобильных решений, внедрения POS/CRM и построения интеграций.',
    },
    contact: {
      eyebrow: 'Контакты',
      heading: 'Обсудим ваш следующий цифровой продукт',
      subtitle:
        'Опишите задачи проекта, желаемые сроки или процессы для автоматизации. Открыт к прямым заказам и международному сотрудничеству.',
      directChannelsTitle: 'Прямые контакты',
      directChannelsSubtitle:
        'Выберите удобную платформу для оперативной связи и согласования деталей.',
      form: {
        title: 'Отправить заявку',
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Александр Смирнов',
        emailLabel: 'Электронная почта',
        emailPlaceholder: 'alex@company.com',
        subjectLabel: 'Тема обращения',
        subjectPlaceholder: 'SaaS-платформа / Автоматизация n8n / Мобильное приложение',
        messageLabel: 'Детали проекта',
        messagePlaceholder:
          'Кратко опишите задачу, цели проекта, ориентировочные сроки и ключевые требования...',
        submitIdle: 'Отправить сообщение',
        submitSending: 'Отправка в Telegram...',
        successTitle: 'Заявка отправлена в Telegram',
        successBody:
          'Спасибо за обращение! Заявка доставлена напрямую ко мне в Telegram. Я изучу детали проекта и свяжусь с вами в ближайшее время.',
        sendAnother: 'Отправить ещё одно сообщение',
        openEmailApp: 'Открыть в почте',
        openTelegram: 'Написать в Telegram',
        errorBanner: 'Пожалуйста, проверьте выделенные поля формы.',
        errorNotConfigured:
          'Автоматическая отправка в Telegram ещё не настроена на сервере. Вы можете отправить заявку напрямую в Telegram (@bjreserve) или через почту ниже.',
        errorRateLimit:
          'Слишком много отправок подряд. Подождите несколько минут или напишите напрямую в Telegram (@bjreserve).',
        errorSendFailed:
          'Не удалось доставить заявку прямо сейчас. Попробуйте ещё раз или напишите напрямую в Telegram (@bjreserve) или на почту.',
        errors: {
          nameRequired: 'Укажите ваше имя.',
          nameMin: 'Имя должно содержать минимум 2 символа.',
          emailRequired: 'Укажите адрес электронной почты.',
          emailInvalid: 'Введите корректный email-адрес.',
          subjectRequired: 'Укажите тему обращения.',
          messageRequired: 'Опишите ваш проект или вопрос.',
          messageMin: 'Добавьте хотя бы 15 символов описания.',
        },
      },
    },
    footer: {
      tagline: 'Создаю умные приложения и автоматизирую бизнес.',
      copyright: 'Все права защищены.',
      backToTop: 'Наверх',
    },
  },
};
