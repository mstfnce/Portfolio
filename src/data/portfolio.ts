import type {
  CertificateItem,
  EducationItem,
  ExperienceData,
  Locale,
  PortfolioDataset,
  ProfileData,
  ProjectItem,
  RoomDefinition,
  SkillCategory,
  SocialLinks,
  UiCopy,
} from "@/types/portfolio";

export const SOCIAL_LINKS: SocialLinks = {
  github: "https://github.com/mstfnce",
  linkedin: "https://www.linkedin.com/in/mustafa-ince-3b3b2a300",
  email: "mustafancee.52@gmail.com",
  cvPdf: "/Mustafa_Ince_CV.pdf",
};

const PROFILE_BY_LOCALE: Record<Locale, ProfileData> = {
  tr: {
    name: "Mustafa İnce",
    initials: "Mİ",
    role: "Backend Developer",
    stackBadge: ".NET / ASP.NET Core",
    location: "İstanbul",
    headlineMeta:
      "İstanbul · Yazılım Mühendisliği 4. sınıf, Haliç Üniversitesi · İSBAK Ar-Ge stajı",
    signMeta: "İstanbul · Yazılım Müh. 4. sınıf · İSBAK Ar-Ge stajı",
    summary:
      "Haliç Üniversitesi Yazılım Mühendisliği son sınıf öğrencisiyim. ASP.NET Core ile RESTful Web API ve MVC uygulamaları geliştiriyorum; veri katmanında EF Core, SQL Server ve PostgreSQL, paketleme ve deploy tarafında Docker ve Linux kullanıyorum. İSBAK Ar-Ge stajımda yapay zekâ destekli bir ihale karar destek sisteminin backend'inde çalıştım.",
    primaryStack: [
      "C#",
      "ASP.NET Core",
      "Web API",
      "EF Core",
      "SQL Server",
      "PostgreSQL",
    ],
    secondaryStack: ["Docker", "Linux", "Git", "React"],
    glanceTitle: "BİR BAKIŞTA",
    glanceItems: [
      {
        label: "Ana uzmanlık",
        value: "C#, ASP.NET Core Web API, EF Core",
      },
      {
        label: "Veri ve altyapı",
        value: "SQL Server, PostgreSQL, Docker, Linux",
      },
      {
        label: "Son deneyim",
        value: "İSBAK Ar-Ge · Backend Yazılım Stajyeri (Ağu – Eyl 2026)",
      },
      {
        label: "Eğitim",
        value: "Haliç Üniversitesi · Yazılım Mühendisliği, 4. sınıf",
      },
    ],
  },
  en: {
    name: "Mustafa İnce",
    initials: "MI",
    role: "Backend Developer",
    stackBadge: ".NET / ASP.NET Core",
    location: "Istanbul",
    headlineMeta:
      "Istanbul · Senior Software Engineering Student, Haliç University · İSBAK R&D Internship",
    signMeta: "Istanbul · Software Eng. Senior · İSBAK R&D Internship",
    summary:
      "Senior Software Engineering student at Haliç University. I build RESTful Web APIs and MVC applications with ASP.NET Core, working with EF Core, SQL Server, and PostgreSQL on the data layer, and Docker and Linux for containerization and deployment. During my R&D internship at İSBAK, I worked on the backend of an AI-assisted public tender decision-support system.",
    primaryStack: [
      "C#",
      "ASP.NET Core",
      "Web API",
      "EF Core",
      "SQL Server",
      "PostgreSQL",
    ],
    secondaryStack: ["Docker", "Linux", "Git", "React"],
    glanceTitle: "AT A GLANCE",
    glanceItems: [
      {
        label: "Core focus",
        value: "C#, ASP.NET Core Web API, EF Core",
      },
      {
        label: "Data & infrastructure",
        value: "SQL Server, PostgreSQL, Docker, Linux",
      },
      {
        label: "Recent experience",
        value: "İSBAK R&D · Backend Software Intern (Aug – Sep 2026)",
      },
      {
        label: "Education",
        value: "Haliç University · Software Engineering, 4th Year",
      },
    ],
  },
};

const SKILLS_BY_LOCALE: Record<Locale, SkillCategory[]> = {
  tr: [
    {
      id: "backend",
      title: "Backend",
      isMain: true,
      mainBadgeLabel: "ana odak",
      description:
        "C#, ASP.NET Core (MVC ve Web API), RESTful API tasarımı, Entity Framework Core, SQL Server (MSSQL), PostgreSQL.",
      tags: ["C#", "ASP.NET Core", "Web API", "EF Core", "MSSQL", "PostgreSQL"],
    },
    {
      id: "devops",
      title: "DevOps ve araçlar",
      description:
        "Docker ve Docker Compose, Git / GitHub, CI/CD (GitLab CI, GitHub Actions), Linux (systemd, Nginx, SSH, ufw, Let's Encrypt), PowerShell.",
      tags: ["Docker", "Git", "CI/CD", "Linux", "Nginx"],
    },
    {
      id: "frontend-mobile",
      title: "Önyüz ve mobil",
      description:
        "React, TypeScript, JavaScript ve Bootstrap ile arayüzler; Java ile Android uygulamaları.",
      tags: ["React", "TypeScript", "JavaScript", "Android / Java"],
    },
  ],
  en: [
    {
      id: "backend",
      title: "Backend",
      isMain: true,
      mainBadgeLabel: "primary focus",
      description:
        "C#, ASP.NET Core (MVC & Web API), RESTful API design, Entity Framework Core, SQL Server (MSSQL), PostgreSQL.",
      tags: ["C#", "ASP.NET Core", "Web API", "EF Core", "MSSQL", "PostgreSQL"],
    },
    {
      id: "devops",
      title: "DevOps & tooling",
      description:
        "Docker & Docker Compose, Git / GitHub, CI/CD (GitLab CI, GitHub Actions), Linux (systemd, Nginx, SSH, ufw, Let's Encrypt), PowerShell.",
      tags: ["Docker", "Git", "CI/CD", "Linux", "Nginx"],
    },
    {
      id: "frontend-mobile",
      title: "Frontend & mobile",
      description:
        "Web interfaces with React, TypeScript, JavaScript, and Bootstrap; native Android applications with Java.",
      tags: ["React", "TypeScript", "JavaScript", "Android / Java"],
    },
  ],
};

const PROJECTS_BY_LOCALE: Record<Locale, ProjectItem[]> = {
  tr: [
    {
      id: "ihalebak",
      featured: true,
      shortLabel: "İHALEBAK",
      title: "İhaleBak",
      subtitle: "İSBAK Ar-Ge · ekip projesi · backend",
      date: "2026",
      description:
        "EKAP'taki kamu ihale ilanlarını takip eden, kurumun ilgi alanlarına göre filtreleyen ve yapay zekâ destekli puanlamayla önceliklendiren karar destek sistemi. Backend tarafında çalıştım; sistemi satış ofisine ve ilgili birimlere sundum, kullanım kılavuzunu hazırladım.",
      tags: ["Backend", "Karar destek", "Yapay zekâ destekli puanlama"],
      note: "Kurum içi proje",
      links: [],
    },
    {
      id: "dotnet-store",
      featured: true,
      repo: "Dotnet-Store",
      shortLabel: "STORE",
      title: "Dotnet Store",
      subtitle: "ASP.NET Core MVC e-ticaret platformu",
      description:
        "EF Core ve SQL Server ile veri katmanı, ASP.NET Core Identity ile kullanıcı yönetimi ve Iyzipay ödeme entegrasyonu. Docker Compose ile container'lı deploy.",
      tags: [
        "ASP.NET Core MVC",
        "EF Core",
        "MSSQL",
        "Identity",
        "Iyzipay",
        "Docker",
      ],
      links: [
        {
          label: "GitHub'da incele",
          href: "https://github.com/mstfnce/Dotnet-Store",
        },
      ],
    },
    {
      id: "project-manager",
      featured: true,
      repo: "Project-Manager",
      shortLabel: "TAKİP",
      title: "Proje Takip Sistemi",
      subtitle: "React + ASP.NET Core Web API · PostgreSQL",
      description:
        "Birden fazla projenin planlama ve dokümantasyon aşamalarını tek panelden takip eden fullstack sistem. İSBAK stajım sırasında, mentorlarımın rehberliğinde kurum içi araç olarak geliştirdim.",
      tags: ["ASP.NET Core Web API", "React", "PostgreSQL"],
      links: [
        {
          label: "GitHub'da incele",
          href: "https://github.com/mstfnce/Project-Manager",
        },
      ],
    },
    {
      id: "movie-app",
      repo: "MovieApp",
      shortLabel: "MOVIE",
      title: "MovieApp",
      subtitle: "React + Vite",
      description:
        "TMDB API ile film keşfi: arama, film detayları, tema değiştirme ve izleme listesi.",
      tags: ["React", "Vite", "TMDB API"],
      links: [
        {
          label: "GitHub'da aç",
          href: "https://github.com/mstfnce/MovieApp",
        },
      ],
    },
    {
      id: "cashflow-app",
      repo: "CashFlow-App",
      shortLabel: "CASHFLOW",
      title: "CashFlow App",
      subtitle: "Android · Java · Firebase",
      description:
        "Firebase entegrasyonlu kişisel finans takip uygulaması.",
      tags: ["Android", "Java", "Firebase"],
      links: [
        {
          label: "GitHub'da aç",
          href: "https://github.com/mstfnce/CashFlow-App",
        },
      ],
    },
    {
      id: "weather-app",
      repo: "Weather-App",
      shortLabel: "WEATHER",
      title: "Weather-App",
      subtitle: "React",
      description:
        "OpenWeather API ile anlık durum, saatlik ve 5 günlük tahmin.",
      tags: ["React", "OpenWeather API"],
      links: [
        {
          label: "GitHub'da aç",
          href: "https://github.com/mstfnce/Weather-App",
        },
      ],
    },
    {
      id: "task-tracker-app",
      repo: "Task-Tracker-App",
      shortLabel: "TASKS",
      title: "Task Tracker App",
      subtitle: "Android · Java",
      description: "Görev ve iş takip uygulaması.",
      tags: ["Android", "Java"],
      links: [
        {
          label: "GitHub'da aç",
          href: "https://github.com/mstfnce/Task-Tracker-App",
        },
      ],
    },
  ],
  en: [
    {
      id: "ihalebak",
      featured: true,
      shortLabel: "IHALEBAK",
      title: "İhaleBak",
      subtitle: "İSBAK R&D · team project · backend",
      date: "2026",
      description:
        "Decision-support platform that monitors public tender notices on EKAP, filters them by company domain interest, and prioritizes opportunities with AI-assisted scoring. Worked on the backend, presented the system to the sales office and relevant departments, and authored the user manual.",
      tags: ["Backend", "Decision Support", "AI-Assisted Scoring"],
      note: "Internal enterprise project",
      links: [],
    },
    {
      id: "dotnet-store",
      featured: true,
      repo: "Dotnet-Store",
      shortLabel: "STORE",
      title: "Dotnet Store",
      subtitle: "ASP.NET Core MVC e-commerce platform",
      description:
        "Data layer built with EF Core and SQL Server, authentication & user management via ASP.NET Core Identity, and Iyzipay payment gateway integration. Containerized deployment with Docker Compose.",
      tags: [
        "ASP.NET Core MVC",
        "EF Core",
        "MSSQL",
        "Identity",
        "Iyzipay",
        "Docker",
      ],
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/mstfnce/Dotnet-Store",
        },
      ],
    },
    {
      id: "project-manager",
      featured: true,
      repo: "Project-Manager",
      shortLabel: "TRACKER",
      title: "Project Tracking System",
      subtitle: "React + ASP.NET Core Web API · PostgreSQL",
      description:
        "Full-stack platform tracking planning and documentation phases across multiple projects from a unified dashboard. Built as an internal tool under mentor guidance during my İSBAK internship.",
      tags: ["ASP.NET Core Web API", "React", "PostgreSQL"],
      links: [
        {
          label: "View on GitHub",
          href: "https://github.com/mstfnce/Project-Manager",
        },
      ],
    },
    {
      id: "movie-app",
      repo: "MovieApp",
      shortLabel: "MOVIE",
      title: "MovieApp",
      subtitle: "React + Vite",
      description:
        "Movie discovery app powered by TMDB API featuring search, detailed views, theme toggle, and watchlist management.",
      tags: ["React", "Vite", "TMDB API"],
      links: [
        {
          label: "Open on GitHub",
          href: "https://github.com/mstfnce/MovieApp",
        },
      ],
    },
    {
      id: "cashflow-app",
      repo: "CashFlow-App",
      shortLabel: "CASHFLOW",
      title: "CashFlow App",
      subtitle: "Android · Java · Firebase",
      description:
        "Personal finance and expense tracking mobile application integrated with Firebase.",
      tags: ["Android", "Java", "Firebase"],
      links: [
        {
          label: "Open on GitHub",
          href: "https://github.com/mstfnce/CashFlow-App",
        },
      ],
    },
    {
      id: "weather-app",
      repo: "Weather-App",
      shortLabel: "WEATHER",
      title: "Weather-App",
      subtitle: "React",
      description:
        "Real-time weather conditions, hourly breakdown, and 5-day forecast using the OpenWeather API.",
      tags: ["React", "OpenWeather API"],
      links: [
        {
          label: "Open on GitHub",
          href: "https://github.com/mstfnce/Weather-App",
        },
      ],
    },
    {
      id: "task-tracker-app",
      repo: "Task-Tracker-App",
      shortLabel: "TASKS",
      title: "Task Tracker App",
      subtitle: "Android · Java",
      description: "Mobile task and to-do management application.",
      tags: ["Android", "Java"],
      links: [
        {
          label: "Open on GitHub",
          href: "https://github.com/mstfnce/Task-Tracker-App",
        },
      ],
    },
  ],
};

const EXPERIENCE_BY_LOCALE: Record<Locale, ExperienceData> = {
  tr: {
    organization: "İSBAK Ar-Ge",
    fullOrganization:
      "İstanbul Bilişim ve Akıllı Kent Teknolojileri A.Ş. · İstanbul",
    role: "Backend Yazılım Stajyeri",
    date: "Ağu – Eyl 2026",
    groups: [
      {
        title: "İhaleBak (ekip projesi)",
        items: [
          "EKAP'taki kamu ihale ilanlarını takip eden, kurumun ilgi alanlarına göre filtreleyen ve yapay zekâ destekli puanlamayla önceliklendiren karar destek sisteminin backend tarafında çalıştım.",
          "İhaleBak'ı satış ofisine ve ilgili birimlere sundum; sunumu ve kullanım kılavuzunu hazırladım.",
        ],
      },
      {
        title: "Diğer sorumluluklar",
        items: [
          "Kurum içi araç olarak Proje Takip Sistemi'ni geliştirdim (React + ASP.NET Core Web API).",
          "Stajyer puantaj sistemindeki revizyonları üstlendim.",
          "Linux üzerinde uygulama deploy'u, CI/CD temelleri (GitLab CI, GitHub Actions) ve ekip içi Git iş akışları üzerine çalıştım.",
          "Farklı birimleri ziyaret edip yazılım ve donanım mühendislerinden altyapı ve sistemleri öğrendim.",
        ],
      },
    ],
  },
  en: {
    organization: "İSBAK R&D",
    fullOrganization:
      "Istanbul IT and Smart City Technologies Inc. (İSBAK) · Istanbul",
    role: "Backend Software Intern",
    date: "Aug – Sep 2026",
    groups: [
      {
        title: "İhaleBak (team project)",
        items: [
          "Worked on the backend of an AI-assisted tender decision-support platform that tracks public tenders on EKAP, filters them by domain relevance, and scores priority.",
          "Presented İhaleBak to the sales office and stakeholder departments; prepared both the presentation deck and the end-user documentation.",
        ],
      },
      {
        title: "Additional responsibilities",
        items: [
          "Developed an internal Project Tracking System (React + ASP.NET Core Web API + PostgreSQL).",
          "Implemented revisions and fixes on the internal intern time-tracking application.",
          "Practiced Linux application deployment, CI/CD fundamentals (GitLab CI, GitHub Actions), and team Git workflows.",
          "Collaborated across departments with software and hardware engineers to study smart-city infrastructure systems.",
        ],
      },
    ],
  },
};

const EDUCATION_BY_LOCALE: Record<Locale, EducationItem[]> = {
  tr: [
    {
      institution: "Haliç Üniversitesi",
      subtitle: "Yazılım Mühendisliği · 4. sınıf",
      period: "devam ediyor",
    },
    {
      institution: "Ünye Fen Lisesi",
      subtitle: "Ordu / Ünye",
      period: "2018 – 2022",
      isMinor: true,
    },
  ],
  en: [
    {
      institution: "Haliç University",
      subtitle: "B.S. in Software Engineering · 4th Year",
      period: "ongoing",
    },
    {
      institution: "Ünye Science High School",
      subtitle: "Ordu / Ünye",
      period: "2018 – 2022",
      isMinor: true,
    },
  ],
};

const CERTIFICATES_BY_LOCALE: Record<Locale, CertificateItem[]> = {
  tr: [
    {
      title: "Uygulamalı Web Geliştirme Eğitimi",
      issuer: "Sadık Turan",
      meta: "100 saat · Eyl 2026",
    },
    {
      title: "Çaylak Kurt Eğitimi",
      issuer: "Kurt Eğitim Merkezi · Tuncay Erol",
      meta: "40 saat · Ara 2025",
    },
    {
      title: "Java ile Android Programlama: 101",
      issuer: "Udemy · Tuncay Erol",
      meta: "27 saat · May 2025",
    },
    {
      title: "PowerShell ile Bilgisayar Programlama",
      issuer: "Udemy · Tuncay Erol",
      meta: "6,5 saat · Eyl 2026",
    },
  ],
  en: [
    {
      title: "Applied Web Development Bootcamp",
      issuer: "Sadık Turan",
      meta: "100 hrs · Sep 2026",
    },
    {
      title: "Rookie Wolf Training",
      issuer: "Kurt Training Center · Tuncay Erol",
      meta: "40 hrs · Dec 2025",
    },
    {
      title: "Android Programming with Java: 101",
      issuer: "Udemy · Tuncay Erol",
      meta: "27 hrs · May 2025",
    },
    {
      title: "Computer Programming with PowerShell",
      issuer: "Udemy · Tuncay Erol",
      meta: "6.5 hrs · Sep 2026",
    },
  ],
};

const UI_COPY_BY_LOCALE: Record<Locale, UiCopy> = {
  tr: {
    nav: {
      quickAccessAria: "Hızlı erişim",
      linksAria: "Bağlantılar",
      roomsAria: "Odalar arası geçiş",
      switchToClassic: "Klasik görünüm",
      switchToClassicShort: "Liste",
      switchToClassicTitle: "Oyunsuz, tek sayfalık klasik görünüm",
      switchToGame: "Koridoru gez",
      emailButton: "E-posta",
      emailTitle: "E-posta gönder",
      cvButtonLong: "CV (PDF)",
      cvButtonShort: "CV",
      cvTitle: "Tek sayfalık CV'yi yeni sekmede aç (PDF, İngilizce)",
      experience: "Deneyim",
      projects: "Projeler",
      skills: "Beceriler",
      education: "Eğitim",
      contact: "İletişim",
      corridorHome: "Koridor",
    },
    badges: {
      featured: "★ Öne çıkan",
      liveDemo: "Canlı demo",
    },
    actions: {
      openCvPdf: "CV'yi aç (PDF)",
      downloadCv: "İndir",
      sendEmail: "E-posta gönder",
      openContactForm: "Mesaj formu",
      copyAddress: "Adresi kopyala",
      copied: "Kopyalandı ✓",
      copyFailed: "Kopyalanamadı",
      detailUp: "Detay ↑",
      close: "Kapat",
    },
    contactForm: {
      title: "Doğrudan mesaj gönder",
      subtitle: "Form üzerinden bıraktığın mesaj doğrudan e-posta kutuma düşer.",
      nameLabel: "Ad Soyad",
      namePlaceholder: "Adınız",
      emailLabel: "E-posta",
      emailPlaceholder: "ornek@eposta.com",
      messageLabel: "Mesaj",
      messagePlaceholder: "Staj, iş fırsatı veya proje detayları...",
      submitButton: "Mesajı gönder",
      sendingButton: "Gönderiliyor...",
      successMessage: "Mesajın iletildi. En kısa sürede dönüş yapacağım.",
      devModeNotice:
        "Geliştirme modu: Mesaj terminal konsoluna yazdırıldı (canlıda RESEND_API_KEY ile e-postaya düşer).",
      rateLimitError: "Çok sık istek gönderildi. Lütfen birkaç dakika sonra tekrar dene.",
      validationError: "Lütfen geçerli bir isim, e-posta ve en az 10 karakterlik mesaj gir.",
      genericError: "Gönderim sırasında hata oluştu. Doğrudan e-posta bağlantısını kullanabilirsin.",
    },
    sections: {
      experienceTitle: "Deneyim",
      featuredProjectsTitle: "Öne çıkan işler",
      skillsTitle: "Teknik beceriler",
      otherProjectsTitle: "Diğer projeler",
      educationAndCertsTitle: "Eğitim ve sertifikalar",
      contactHeading: "Birlikte çalışalım",
      contactSubtext: "Staj, iş ya da proje için yazabilirsin.",
      footerGamifiedPrefix: "Bu sayfanın oyunlaştırılmış hali:",
    },
    game: {
      canvasAria:
        "Karakterin yürüdüğü portföy koridoru. Aynı içerik klasik görünümde de var.",
      cardAria: "Nesne bilgisi",
      corridorExitLabel: "koridor",
      featuredDividerLeft: "← öne çıkan",
      sideProjectsDividerRight: "yan projeler →",
      signHintTouch: "▶ ile yürü · üstteki etiketlerle odaya atla",
      signHintDesktop: "→ yürü · tekerlekle kaydır · 1–5 ile odaya atla",
      greetingTouch: "Merhaba! ▶ ile yürü",
      greetingDesktop: "Merhaba! → ile yürü",
      enterPromptTouch: "[ ↑ ] gir",
      enterPromptDesktop: "[ Enter ] gir",
      returnCorridorTouch: "[ ↑ ] koridor",
      returnCorridorDesktop: "[ Enter ] koridor",
      returnBubbleTouch: "↑ koridora dön",
      returnBubbleDesktop: "↑ / Enter / Esc → koridor",
      inspectedSuffix: "incelendi",
      explorationPrefix: "Keşif",
      roomsSuffix: "oda",
      keysHall:
        "<kbd>←</kbd><kbd>→</kbd> yürü · <kbd>Shift</kbd> koş · tekerlek kaydırır · <kbd>↑</kbd>/<kbd>Enter</kbd> gir · <kbd>1</kbd>–<kbd>5</kbd> odaya atla",
      keysRoomPrefix:
        "<kbd>←</kbd><kbd>→</kbd> yürü · <kbd>Shift</kbd> koş · tekerlek kaydırır · <kbd>1</kbd>–",
      keysRoomSuffix: " nesneye git · <kbd>Esc</kbd> koridor",
      touchLeftAria: "Sola yürü",
      touchRightAria: "Sağa yürü",
      touchJumpAria: "Zıpla",
      touchEnterAria: "Gir veya detayı aç",
    },
  },
  en: {
    nav: {
      quickAccessAria: "Quick access",
      linksAria: "External links",
      roomsAria: "Room navigation",
      switchToClassic: "Classic view",
      switchToClassicShort: "List",
      switchToClassicTitle: "Single-page classic layout without the game",
      switchToGame: "Walk the corridor",
      emailButton: "Email",
      emailTitle: "Send email",
      cvButtonLong: "CV (PDF)",
      cvButtonShort: "CV",
      cvTitle: "Open one-page CV in a new tab (PDF, English)",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
      corridorHome: "Corridor",
    },
    badges: {
      featured: "★ Featured",
      liveDemo: "Live demo",
    },
    actions: {
      openCvPdf: "Open CV (PDF)",
      downloadCv: "Download",
      sendEmail: "Send email",
      openContactForm: "Message form",
      copyAddress: "Copy address",
      copied: "Copied ✓",
      copyFailed: "Copy failed",
      detailUp: "Details ↑",
      close: "Close",
    },
    contactForm: {
      title: "Send a direct message",
      subtitle: "Messages submitted here are delivered straight to my inbox.",
      nameLabel: "Full Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Role, internship opportunity, or project details...",
      submitButton: "Send message",
      sendingButton: "Sending...",
      successMessage: "Your message has been sent. I'll get back to you soon.",
      devModeNotice:
        "Dev mode: Message logged to server console (in production, RESEND_API_KEY delivers to email).",
      rateLimitError: "Too many requests. Please wait a few minutes and try again.",
      validationError: "Please enter a valid name, email address, and a message of at least 10 characters.",
      genericError: "Could not deliver message right now. Feel free to use the direct email button.",
    },
    sections: {
      experienceTitle: "Experience",
      featuredProjectsTitle: "Featured work",
      skillsTitle: "Technical skills",
      otherProjectsTitle: "Other projects",
      educationAndCertsTitle: "Education & certificates",
      contactHeading: "Let's work together",
      contactSubtext:
        "Feel free to reach out for backend roles, internships, or project collaborations.",
      footerGamifiedPrefix: "Interactive version of this page:",
    },
    game: {
      canvasAria:
        "Interactive 2D portfolio corridor. All content is also available in classic view.",
      cardAria: "Object details",
      corridorExitLabel: "corridor",
      featuredDividerLeft: "← featured",
      sideProjectsDividerRight: "side projects →",
      signHintTouch: "Walk with ▶ · jump to rooms via top tabs",
      signHintDesktop: "→ walk · scroll wheel · press 1–5 to jump rooms",
      greetingTouch: "Hi! Use ▶ to walk",
      greetingDesktop: "Hi! Press → to walk",
      enterPromptTouch: "[ ↑ ] enter",
      enterPromptDesktop: "[ Enter ] enter",
      returnCorridorTouch: "[ ↑ ] corridor",
      returnCorridorDesktop: "[ Enter ] corridor",
      returnBubbleTouch: "↑ back to corridor",
      returnBubbleDesktop: "↑ / Enter / Esc → corridor",
      inspectedSuffix: "inspected",
      explorationPrefix: "Explored",
      roomsSuffix: "rooms",
      keysHall:
        "<kbd>←</kbd><kbd>→</kbd> walk · <kbd>Shift</kbd> run · wheel scrolls · <kbd>↑</kbd>/<kbd>Enter</kbd> enter · <kbd>1</kbd>–<kbd>5</kbd> jump room",
      keysRoomPrefix:
        "<kbd>←</kbd><kbd>→</kbd> walk · <kbd>Shift</kbd> run · wheel scrolls · <kbd>1</kbd>–",
      keysRoomSuffix: " go to item · <kbd>Esc</kbd> corridor",
      touchLeftAria: "Walk left",
      touchRightAria: "Walk right",
      touchJumpAria: "Jump",
      touchEnterAria: "Enter or open details",
    },
  },
};

function buildRooms(
  locale: Locale,
  profile: ProfileData,
  skills: SkillCategory[],
  projects: ProjectItem[],
  experience: ExperienceData,
  education: EducationItem[],
  certificates: CertificateItem[]
): RoomDefinition[] {
  const isTr = locale === "tr";

  return [
    {
      id: "hakkimda",
      name: isTr ? "Hakkımda" : "About",
      path: "~/about",
      icon: "id",
      intro: isTr
        ? "Kim olduğum ve hangi araçlarla çalıştığım."
        : "Who I am and the stack I work with.",
      items: [
        {
          kind: "id",
          title: profile.name,
          subtitle: `${profile.role} · ${profile.stackBadge} · ${profile.location}`,
          description: profile.summary,
          links: [
            { label: "GitHub", href: SOCIAL_LINKS.github },
            { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
          ],
        },
        {
          kind: "rack",
          title: skills[0].title,
          date: skills[0].mainBadgeLabel,
          description: skills[0].description,
          tags: skills[0].tags,
        },
        {
          kind: "boxes",
          title: skills[1].title,
          description: skills[1].description,
          tags: skills[1].tags,
        },
        {
          kind: "monitor",
          title: skills[2].title,
          description: skills[2].description,
          tags: skills[2].tags,
        },
      ],
    },
    {
      id: "projeler",
      name: isTr ? "Projeler" : "Projects",
      path: "~/projects",
      icon: "code",
      intro: isTr
        ? "Önce öne çıkan üç iş, ardından yan projeler. Üstteki etiketlerle doğrudan atla."
        : "Three featured projects first, followed by side projects. Use the top chips to jump directly.",
      items: [
        ...projects.map((p) => ({
          kind: (p.featured ? "showcase" : "arcade") as "showcase" | "arcade",
          title: p.title,
          subtitle: p.subtitle,
          description: p.description,
          tags: p.tags,
          date: p.date,
          shortLabel: p.shortLabel,
          featured: p.featured,
          repo: p.repo,
          note: p.note,
          githubMeta: p.githubMeta,
          links: p.links,
        })),
        {
          kind: "terminal",
          title: isTr ? "Tüm repolar" : "All repositories",
          description: isTr
            ? "Bütün açık kodlarım GitHub profilimde."
            : "All of my open-source repositories on GitHub.",
          links: [{ label: "github.com/mstfnce", href: SOCIAL_LINKS.github }],
        },
      ],
    },
    {
      id: "deneyim",
      name: isTr ? "Deneyim" : "Experience",
      path: "~/experience",
      icon: "case",
      intro: `${experience.role} · ${experience.organization} · ${experience.date}`,
      items: [
        {
          kind: "frame",
          yearBadge: "2026",
          title: isTr ? "İSBAK · İhaleBak" : "İSBAK · İhaleBak",
          subtitle: `${experience.role} · ${experience.fullOrganization}`,
          date: experience.date,
          list: experience.groups[0].items,
        },
        {
          kind: "frame",
          yearBadge: "2026",
          title: isTr ? "İSBAK · staj" : "İSBAK · internship",
          subtitle: experience.groups[1].title,
          date: experience.date,
          list: experience.groups[1].items,
        },
        {
          kind: "frame",
          yearBadge: isTr ? "şimdi" : "now",
          title: education[0].institution,
          subtitle: education[0].subtitle,
          date: education[0].period,
          description: isTr
            ? "Lisans eğitimim sürüyor."
            : "Undergraduate studies in progress.",
        },
      ],
    },
    {
      id: "iletisim",
      name: isTr ? "İletişim" : "Contact",
      path: "~/contact",
      icon: "mail",
      intro: isTr
        ? "Staj, iş ya da proje için yazabilirsin."
        : "Reach out for roles, internships, or collaborations.",
      items: [
        {
          kind: "mailbox",
          title: isTr ? "E-posta" : "Email",
          description: SOCIAL_LINKS.email,
          mailTo: SOCIAL_LINKS.email,
          copyText: SOCIAL_LINKS.email,
        },
        {
          kind: "terminal",
          title: "GitHub",
          description: isTr
            ? "Projelerimin kodları."
            : "Source code of my projects.",
          links: [{ label: "github.com/mstfnce", href: SOCIAL_LINKS.github }],
        },
        {
          kind: "board",
          title: "LinkedIn",
          description: isTr
            ? "Profesyonel profilim."
            : "My professional profile.",
          links: [
            {
              label: isTr ? "LinkedIn profilini aç" : "Open LinkedIn profile",
              href: SOCIAL_LINKS.linkedin,
            },
          ],
        },
      ],
    },
    {
      id: "cv",
      name: "CV",
      path: "~/cv",
      icon: "doc",
      intro: isTr
        ? "Tek sayfalık CV'mi aç; eğitim ve sertifikalar da burada."
        : "Open my one-page CV; education and certificates are listed here too.",
      items: [
        {
          kind: "printer",
          title: isTr ? "Özgeçmiş (PDF)" : "Resume / CV (PDF)",
          subtitle: isTr ? "Tek sayfa · İngilizce" : "One page · English",
          description: isTr
            ? "Deneyim, projeler, beceriler, eğitim ve sertifikalar tek sayfada."
            : "Experience, projects, technical skills, education, and certificates on a single page.",
          isCvPrint: true,
        },
        {
          kind: "doc",
          title: isTr ? "Eğitim" : "Education",
          list: education.map(
            (e) => `${e.institution} — ${e.subtitle} (${e.period})`
          ),
        },
        {
          kind: "doc",
          title: isTr ? "Sertifikalar" : "Certificates",
          list: certificates.map((c) => `${c.title} — ${c.issuer} (${c.meta})`),
        },
      ],
    },
  ];
}

export function getPortfolioData(locale: Locale = "tr"): PortfolioDataset {
  const profile = PROFILE_BY_LOCALE[locale];
  const skills = SKILLS_BY_LOCALE[locale];
  const projects = PROJECTS_BY_LOCALE[locale];
  const experience = EXPERIENCE_BY_LOCALE[locale];
  const education = EDUCATION_BY_LOCALE[locale];
  const certificates = CERTIFICATES_BY_LOCALE[locale];
  const ui = UI_COPY_BY_LOCALE[locale];

  return {
    locale,
    links: SOCIAL_LINKS,
    profile,
    skills,
    projects,
    experience,
    education,
    certificates,
    rooms: buildRooms(
      locale,
      profile,
      skills,
      projects,
      experience,
      education,
      certificates
    ),
    ui,
  };
}
