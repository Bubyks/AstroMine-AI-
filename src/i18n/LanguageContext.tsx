import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "en" | "ru";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.idea": { en: "Idea", ru: "Идея" },
  "nav.about": { en: "About", ru: "О нас" },
  "nav.asteroids": { en: "Asteroids", ru: "Астероиды" },
  "nav.news": { en: "News", ru: "Новости" },
  "nav.map": { en: "Map", ru: "Карта" },
  "nav.pricing": { en: "Pricing", ru: "Тарифы" },
  "nav.contact": { en: "Contact", ru: "Контакты" },

  // Hero
  "hero.subtitle": {
    en: "AI-powered analytics turning asteroid & comet data into actionable mining intelligence. We analyze space resources — so you can plan smarter missions.",
    ru: "ИИ-аналитика, превращающая данные об астероидах и кометах в разведку для горнодобычи. Мы анализируем космические ресурсы — чтобы вы планировали миссии эффективнее.",
  },
  "hero.explore": { en: "Explore Our Mission", ru: "Узнать о миссии" },
  "hero.viewAsteroids": { en: "View Asteroids", ru: "Смотреть астероиды" },

  // Idea
  "idea.title": { en: "The", ru: "Наша" },
  "idea.titleHighlight": { en: "Idea", ru: "Идея" },
  "idea.subtitle": {
    en: "We don't mine asteroids — we make mining them possible. AstroMine AI turns raw space data into precise, AI-driven prospecting intelligence for the next era of resource extraction.",
    ru: "Мы не добываем астероиды — мы делаем их добычу возможной. AstroMine AI превращает необработанные космические данные в точную, ИИ-управляемую разведку для новой эры добычи ресурсов.",
  },
  "idea.dataAggregation": { en: "Data Aggregation", ru: "Агрегация данных" },
  "idea.dataAggregationDesc": {
    en: "We collect and unify asteroid & comet data from NASA, ESA, JAXA, SpaceX, Roscosmos, and private missions.",
    ru: "Мы собираем и объединяем данные об астероидах и кометах от NASA, ESA, JAXA, SpaceX, Роскосмос и частных миссий.",
  },
  "idea.aiAnalysis": { en: "AI Analysis", ru: "ИИ-анализ" },
  "idea.aiAnalysisDesc": {
    en: "Our models evaluate composition, economic value, accessibility (Δv), and risk for every object.",
    ru: "Наши модели оценивают состав, экономическую ценность, доступность (Δv) и риски для каждого объекта.",
  },
  "idea.actionableIntelligence": { en: "Actionable Intelligence", ru: "Практическая разведка" },
  "idea.actionableIntelligenceDesc": {
    en: "Clear reports and scores so companies can decide which objects are worth mining.",
    ru: "Понятные отчёты и оценки, чтобы компании могли решить, какие объекты стоит добывать.",
  },
  "idea.riskAssessment": { en: "Risk Assessment", ru: "Оценка рисков" },
  "idea.riskAssessmentDesc": {
    en: "Hazard mapping, trajectory analysis, and mission feasibility scoring for safer operations.",
    ru: "Картирование опасностей, анализ траекторий и оценка выполнимости миссий для безопасных операций.",
  },

  // About
  "about.title": { en: "About", ru: "О" },
  "about.titleHighlight": { en: "Us", ru: "Нас" },
  "about.subtitle": {
    en: "A team of scientists, engineers, and entrepreneurs building the intelligence layer for space resource exploration.",
    ru: "Команда учёных, инженеров и предпринимателей, создающих интеллектуальный уровень для разведки космических ресурсов.",
  },
  "about.partners": { en: "Data Sources & Partners", ru: "Источники данных и партнёры" },
  "about.elena.role": { en: "CEO & Co-Founder", ru: "Генеральный директор и сооснователь" },
  "about.elena.bio": {
    en: "Former NASA JPL research scientist. 15 years in orbital mechanics and asteroid characterization.",
    ru: "Бывший научный сотрудник NASA JPL. 15 лет в орбитальной механике и характеризации астероидов.",
  },
  "about.arjun.role": { en: "CTO & Co-Founder", ru: "Технический директор и сооснователь" },
  "about.arjun.bio": {
    en: "Ex-Google AI lead. Built predictive models processing petabytes of satellite imagery data.",
    ru: "Бывший руководитель ИИ в Google. Создал предиктивные модели для обработки петабайт спутниковых снимков.",
  },
  "about.yuki.role": { en: "Chief Data Scientist", ru: "Главный специалист по данным" },
  "about.yuki.bio": {
    en: "JAXA alumni. Published 40+ papers on spectroscopic analysis of near-Earth objects.",
    ru: "Выпускница JAXA. Опубликовала более 40 статей по спектроскопическому анализу околоземных объектов.",
  },
  "about.marcus.role": { en: "VP of Business Dev", ru: "Вице-президент по развитию бизнеса" },
  "about.marcus.bio": {
    en: "10 years in space-tech venture capital. Connected AstroMine with leading mining corporations.",
    ru: "10 лет в венчурном капитале космических технологий. Связал AstroMine с ведущими горнодобывающими корпорациями.",
  },

  // Asteroids section
  "asteroids.title": { en: "Asteroids", ru: "Астероиды" },
  "asteroids.subtitle": {
    en: "AI-analyzed near-Earth asteroids ranked by economic value, accessibility, and mining potential.",
    ru: "ИИ-анализ околоземных астероидов, ранжированных по экономической ценности, доступности и потенциалу добычи.",
  },
  "asteroids.cometsTitle": { en: "Comets", ru: "Кометы" },
  "asteroids.cometsSubtitle": {
    en: "Volatile-rich comets with water ice and organics — future fuel depots for deep-space exploration.",
    ru: "Кометы, богатые летучими веществами, водяным льдом и органикой — будущие топливные базы для дальнего космоса.",
  },

  // SpaceObjectCard
  "card.value": { en: "Value", ru: "Ценность" },
  "card.risk": { en: "Risk", ru: "Риск" },

  // SpaceObjectModal
  "modal.asteroid": { en: "Asteroid", ru: "Астероид" },
  "modal.comet": { en: "Comet", ru: "Комета" },
  "modal.discovered": { en: "Discovered", ru: "Открыт" },
  "modal.by": { en: "by", ru: "—" },
  "modal.diameter": { en: "Diameter", ru: "Диаметр" },
  "modal.orbitalPeriod": { en: "Orbital Period", ru: "Орбитальный период" },
  "modal.estimatedValue": { en: "Estimated Value", ru: "Оценочная стоимость" },
  "modal.composition": { en: "Composition", ru: "Состав" },
  "modal.aiAnalysis": { en: "AI Analysis", ru: "ИИ-анализ" },
  "modal.missionHistory": { en: "Mission History", ru: "История миссий" },

  // News
  "news.title": { en: "Space", ru: "Космическая" },
  "news.titleHighlight": { en: "Intelligence", ru: "Разведка" },
  "news.subtitle": {
    en: "Curated news from leading space agencies and industry players — filtered and contextualized by AstroMine AI.",
    ru: "Отобранные новости от ведущих космических агентств и индустрии — отфильтрованные и контекстуализированные AstroMine AI.",
  },

  // Solar System
  "solar.title": { en: "Interactive", ru: "Интерактивная" },
  "solar.titleHighlight": { en: "Solar System", ru: "Солнечная Система" },
  "solar.subtitle": {
    en: "Live 3D map of tracked asteroids and comets — rotate, zoom, and hover any object for AI-powered analysis. Hazardous objects are highlighted in red.",
    ru: "3D-карта отслеживаемых астероидов и комет — вращайте, масштабируйте и наводите на объекты для ИИ-анализа. Опасные объекты выделены красным.",
  },
  "solar.loading": { en: "Loading solar system...", ru: "Загрузка солнечной системы..." },
  "solar.legend": { en: "Legend", ru: "Легенда" },
  "solar.hazardous": { en: "Hazardous (Apophis)", ru: "Опасный (Apophis)" },
  "solar.asteroid": { en: "Asteroid", ru: "Астероид" },
  "solar.highValue": { en: "High-value target", ru: "Ценная цель" },
  "solar.controls": { en: "Drag · Scroll to zoom · Hover objects", ru: "Перетаскивайте · Прокрутка для масштаба · Наведите на объекты" },
  "solar.tracked": { en: "Tracked Objects", ru: "Отслеживаемые объекты" },

  // Pricing
  "pricing.title": { en: "Business", ru: "Бизнес" },
  "pricing.titleHighlight": { en: "Model", ru: "Модель" },
  "pricing.subtitle": {
    en: "Subscription tiers designed for startups, agencies, and enterprises exploring space resources.",
    ru: "Тарифные планы для стартапов, агентств и предприятий, исследующих космические ресурсы.",
  },
  "pricing.explorer": { en: "Explorer", ru: "Исследователь" },
  "pricing.explorerDesc": {
    en: "Basic access to public asteroid data and limited AI summaries.",
    ru: "Базовый доступ к публичным данным об астероидах и ограниченные ИИ-сводки.",
  },
  "pricing.mission": { en: "Mission", ru: "Миссия" },
  "pricing.missionDesc": {
    en: "Full AI analysis, premium reports, and API access for teams.",
    ru: "Полный ИИ-анализ, премиум-отчёты и API-доступ для команд.",
  },
  "pricing.enterprise": { en: "Enterprise", ru: "Корпорация" },
  "pricing.enterpriseDesc": {
    en: "Dedicated infrastructure, custom models, and partnership tier.",
    ru: "Выделенная инфраструктура, кастомные модели и партнёрский уровень.",
  },
  "pricing.free": { en: "Free", ru: "Бесплатно" },
  "pricing.custom": { en: "Custom", ru: "Индивидуально" },
  "pricing.getStarted": { en: "Get Started", ru: "Начать" },
  "pricing.contactSales": { en: "Contact Sales", ru: "Связаться с отделом продаж" },
  // Pricing features
  "pricing.f.publicDb": { en: "Public asteroid database", ru: "Публичная база астероидов" },
  "pricing.f.5queries": { en: "5 AI queries / month", ru: "5 ИИ-запросов / мес." },
  "pricing.f.basicRisk": { en: "Basic risk scores", ru: "Базовые оценки рисков" },
  "pricing.f.communitySupport": { en: "Community support", ru: "Поддержка сообщества" },
  "pricing.f.fullDb": { en: "Full object database", ru: "Полная база объектов" },
  "pricing.f.unlimitedAi": { en: "Unlimited AI queries", ru: "Безлимитные ИИ-запросы" },
  "pricing.f.detailedReports": { en: "Detailed economic reports", ru: "Детальные экономические отчёты" },
  "pricing.f.apiAccess": { en: "API access (10K calls)", ru: "API-доступ (10 тыс. запросов)" },
  "pricing.f.prioritySupport": { en: "Priority support", ru: "Приоритетная поддержка" },
  "pricing.f.customAlerts": { en: "Custom alerts", ru: "Настраиваемые оповещения" },
  "pricing.f.everythingMission": { en: "Everything in Mission", ru: "Всё из тарифа Миссия" },
  "pricing.f.customModels": { en: "Custom AI models", ru: "Кастомные ИИ-модели" },
  "pricing.f.dedicatedAnalyst": { en: "Dedicated analyst", ru: "Персональный аналитик" },
  "pricing.f.sla": { en: "SLA guarantee", ru: "Гарантия SLA" },
  "pricing.f.whiteLabel": { en: "White-label reports", ru: "Отчёты под вашим брендом" },
  "pricing.f.onPremise": { en: "On-premise option", ru: "Локальное развёртывание" },

  // Contact
  "contact.title": { en: "Get in", ru: "Свяжитесь с" },
  "contact.titleHighlight": { en: "Touch", ru: "Нами" },
  "contact.subtitle": {
    en: "Interested in partnerships, API access, or custom analysis? Reach out.",
    ru: "Заинтересованы в партнёрстве, API-доступе или индивидуальном анализе? Свяжитесь с нами.",
  },
  "contact.name": { en: "Name", ru: "Имя" },
  "contact.email": { en: "Email", ru: "Эл. почта" },
  "contact.message": { en: "Your message...", ru: "Ваше сообщение..." },
  "contact.send": { en: "Send Message", ru: "Отправить" },
  "contact.thanks": { en: "Thank you! We'll be in touch soon.", ru: "Спасибо! Мы свяжемся с вами в ближайшее время." },
  "contact.footer": {
    en: "© 2026 AstroMine AI. All rights reserved. Turning space data into mining intelligence.",
    ru: "© 2026 AstroMine AI. Все права защищены. Превращаем космические данные в горнодобывающую разведку.",
  },

  // Eco Counter
  "eco.title": { en: "Ecological", ru: "Экологический" },
  "eco.titleHighlight": { en: "Earth Counter", ru: "Счётчик Земли" },
  "eco.subtitle": {
    en: "Asteroid mining doesn't harm the Earth — no deforestation, no toxic waste. See how much we save by mining resources in space instead.",
    ru: "Добыча астероидов не наносит вреда Земле — нет вырубки лесов, нет токсичных отходов. Посмотрите, сколько мы экономим, добывая ресурсы в космосе.",
  },
  "eco.resource": { en: "Resource", ru: "Ресурс" },
  "eco.earthMining": { en: "Earth Mining", ru: "Добыча на Земле" },
  "eco.spaceMining": { en: "Space Mining", ru: "Добыча в космосе" },
  "eco.co2": { en: "CO₂ Emissions", ru: "Выбросы CO₂" },
  "eco.water": { en: "Water Usage", ru: "Расход воды" },
  "eco.deforestation": { en: "Deforestation", ru: "Вырубка лесов" },
  "eco.toxicWaste": { en: "Toxic Waste", ru: "Токсичные отходы" },
  "eco.tPerKg": { en: "t/kg", ru: "т/кг" },
  "eco.lPerKg": { en: "L/kg", ru: "л/кг" },
  "eco.m2PerKg": { en: "m²/kg", ru: "м²/кг" },
  "eco.kgPerKg": { en: "kg/kg", ru: "кг/кг" },
  "eco.lessCO2": { en: "less CO₂", ru: "меньше CO₂" },
  "eco.savingsDesc": {
    en: "For every kilogram mined from this asteroid instead of Earth, the planet is spared pollution, deforestation, and toxic waste.",
    ru: "За каждый килограмм, добытый с этого астероида вместо Земли, планета избавлена от загрязнения, вырубки и токсичных отходов.",
  },
  "eco.forestSaved": { en: "Forest saved", ru: "Лес сохранён" },
  "eco.waterSaved": { en: "Water saved", ru: "Вода сохранена" },
  "eco.co2Avoided": { en: "CO₂ avoided", ru: "CO₂ предотвращён" },
  "eco.wastePrevented": { en: "Waste prevented", ru: "Отходы предотвращены" },

  // AI Chat
  "chat.missionIntel": { en: "Mission Intelligence", ru: "Разведка миссий" },
  "chat.askAbout": {
    en: "Ask about asteroids, comets, mining economics, missions, and risks.",
    ru: "Спрашивайте об астероидах, кометах, экономике добычи, миссиях и рисках.",
  },
  "chat.placeholder": {
    en: "Ask about asteroids, mining, missions...",
    ru: "Спрашивайте об астероидах, добыче, миссиях...",
  },
  "chat.s1": { en: "What's the most valuable asteroid?", ru: "Какой астероид самый ценный?" },
  "chat.s2": { en: "Explain Apophis 2029 flyby risk", ru: "Расскажи о рисках пролёта Apophis в 2029" },
  "chat.s3": { en: "Compare C-type vs M-type asteroids", ru: "Сравни астероиды C-типа и M-типа" },
  "chat.s4": { en: "How does asteroid water mining work?", ru: "Как работает добыча воды с астероидов?" },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("astromine-lang");
    return (saved === "ru" || saved === "en") ? saved : "en";
  });

  const changeLang = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("astromine-lang", newLang);
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
