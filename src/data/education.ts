import type {Localized} from "@/i18n/locales";

export type Education = {
  title: Localized;
  issuer: Localized;
  period: Localized;
  description?: Localized;
  link?: {label: string; href: string};
  courses?: {title: string; href: string}[];
  certificate?: boolean;
};

export const EDUCATION: Education[] = [
  {
    title: {en: "Google AI Professional Certificate", ua: "Google AI Professional Certificate", ru: "Google AI Professional Certificate"},
    issuer: {en: "Google · Coursera", ua: "Google · Coursera", ru: "Google · Coursera"},
    period: {en: "May — Dec 2026", ua: "Тра — Гру 2026", ru: "Май — Дек 2026"},
    description: {
      en: "Applying AI to brainstorming, research, communication, content, data analysis and coding. 20+ AI-built artifacts and a vibe-coded custom AI solution.",
      ua: "Застосування AI для брейнштормінгу, досліджень, комунікації, контенту, аналізу даних і розробки. 20+ артефактів, створених з AI, і власне AI-рішення, зроблене через vibe coding.",
      ru: "Применение AI для брейншторминга, исследований, коммуникации, контента, анализа данных и разработки. 20+ артефактов, созданных с AI, и собственное AI-решение, сделанное через vibe coding."
    },
    courses: [
      {title: "AI Fundamentals", href: "https://coursera.org/verify/AOIFOWVMZDH4"},
      {title: "AI for Brainstorming and Planning", href: "https://coursera.org/verify/ZFOY0PM8LUOK"},
      {title: "AI for Research and Insights", href: "https://coursera.org/verify/L8WV3AXGBQIJ"},
      {title: "AI for Writing and Communicating", href: "https://coursera.org/verify/96ITAOEGN27I"},
      {title: "AI for Content Creation", href: "https://coursera.org/verify/3EODNK4EF6L2"},
      {title: "AI for Data Analysis", href: "https://coursera.org/verify/JMCS2PBA5O17"},
      {title: "AI for App Building", href: "https://coursera.org/verify/XWOK1JRJSERA"},
      {title: "AI for App Deployment", href: "https://coursera.org/verify/DFPIPUPEKAOX"}
    ],
    link: {label: "coursera.org/verify/JN6XEUSXJB7F", href: "https://coursera.org/verify/professional-cert/JN6XEUSXJB7F"},
    certificate: true
  },
  {
    title: {en: "AI for Business 2.0", ua: "ШІ для бізнесу 2.0", ru: "ИИ для бизнеса 2.0"},
    issuer: {
      en: "Google · Ministry of Economy of Ukraine · Edera",
      ua: "Google · Мінекономіки України · Edera",
      ru: "Google · Минэкономики Украины · Edera"
    },
    period: {en: "Nov 2026", ua: "Лис 2026", ru: "Ноя 2026"},
    description: {
      en: "Online course on applying AI in business. Final test score: 100%.",
      ua: "Онлайн-курс про застосування ШІ в бізнесі. Результат підсумкового тестування: 100%.",
      ru: "Онлайн-курс о применении ИИ в бизнесе. Результат итогового тестирования: 100%."
    },
    link: {label: "google.ederalms.com · verify", href: "https://google.ederalms.com/uk/verifycertificate/?uuid=3b1bfdeb-a25e-43d3-a2b2-de5cf2dbe0f9"},
    certificate: true
  },
  {
    title: {en: "Front-End Development Course", ua: "Курс Front-End розробки", ru: "Курс Front-End разработки"},
    issuer: {en: "A-Level Ukraine IT School (Kharkiv)", ua: "IT-школа A-Level Ukraine (Харків)", ru: "IT-школа A-Level Ukraine (Харьков)"},
    period: {en: "Sep 2022 — Apr 2023", ua: "Вер 2022 — Кві 2023", ru: "Сен 2022 — Апр 2023"},
    description: {
      en: "Intensive hands-on program: HTML5/CSS3 (Flexbox, Grid, responsive), JavaScript ES6+ (OOP, DOM), React/Redux SPAs. Team diploma project — a CodePen clone.",
      ua: "Інтенсивна практична програма: HTML5/CSS3 (Flexbox, Grid, адаптив), JavaScript ES6+ (ООП, DOM), SPA на React/Redux. Командний дипломний проєкт — клон CodePen.",
      ru: "Интенсивная практическая программа: HTML5/CSS3 (Flexbox, Grid, адаптив), JavaScript ES6+ (ООП, DOM), SPA на React/Redux. Командный дипломный проект — клон CodePen."
    },
    link: {label: "Certificate No. 6233", href: "https://drive.google.com/file/d/1fHTo8G7cUJj-D7zyIBj34olLYaZhjxl8/view"}
  },
  {
    title: {en: "Digital Marketing & SMM Course", ua: "Курс Digital-маркетингу та SMM", ru: "Курс Digital-маркетинга и SMM"},
    issuer: {en: "EasyMarketing Online School (SmmTargetSchool)", ua: "Онлайн-школа EasyMarketing (SmmTargetSchool)", ru: "Онлайн-школа EasyMarketing (SmmTargetSchool)"},
    period: {en: "2021", ua: "2021", ru: "2021"},
    description: {
      en: "Digital marketing, SMM and targeted advertising; user behavior and conversion-driven layouts.",
      ua: "Digital-маркетинг, SMM і таргетована реклама; поведінка користувачів і верстка, що конвертує.",
      ru: "Digital-маркетинг, SMM и таргетированная реклама; поведение пользователей и вёрстка, которая конвертирует."
    }
  }
];
