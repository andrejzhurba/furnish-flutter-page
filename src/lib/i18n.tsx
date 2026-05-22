import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "uk" | "ru";

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<Lang, Record<string, string>> = {
  uk: {
    // Nav
    "nav.catalog": "Каталог",
    "nav.about": "Про компанію",
    "nav.production": "Виробництво",
    "nav.news": "Новини",
    "nav.contacts": "Контакти",
    "nav.callback": "Передзвоніть мені",

    // Hero
    "hero.subtitle": "Преміальні меблі",
    "hero.title.line1": "Деталі,",
    "hero.title.line2": "що мають значення",
    "hero.watch": "Переглянути відео",

    // About
    "about.title": "Виготовлення м'яких меблів на замовлення",
    "about.text": "М'які меблі — унікальний дизайн, увага до деталей, високий рівень комфорту, eco-friendly. Історія компанії бере свій початок у 2007 році з ідеї створення якісного продукту у сфері дизайну та меблевої індустрії.",
    "about.stat1.label": "років",
    "about.stat1.sub": "з вами",
    "about.stat2.label": "шоурумів",
    "about.stat2.sub": "в Європі",
    "about.stat3.label": "тис",
    "about.stat3.sub": "клієнтів",
    "about.stat4.label": "тис",
    "about.stat4.sub": "виробів виконано",

    // Features
    "features.detail.title": "Увага до деталей",
    "features.detail.text": "Ми проєктуємо меблі для комфортного та стильного життя в сучасному світі, які здатні перетворити ваш відпочинок на справжню насолоду. Ми доводимо до досконалості кожну модель, розробляючи ідеальну конструкцію і підбираючи оптимальне поєднання матеріалів.",
    "features.eco.title": "Надихаючись природою",
    "features.eco.text": "Ми ретельно відбираємо матеріали серед європейських і українських виробників. Ми надаємо перевагу виключно якісним та екологічно чистим матеріалам — таким чином дбаємо не тільки про ваше здоров'я, але й про навколишнє середовище.",
    "features.link": "Про виробництво",

    // Catalog
    "catalog.title": "Наша продукція",
    "catalog.text": "Ми постійно експериментуємо з різними матеріалами, тестуємо новітні технології виробництва меблів, втілюємо в життя унікальне бачення комфорту і дизайну.",
    "catalog.link": "Перейти до каталогу",
    "catalog.all": "Всі",
    "catalog.sofas": "Дивани",
    "catalog.beds": "Ліжка",
    "catalog.chairs": "Крісла",
    "catalog.tables": "Столи",
    "catalog.poufs": "Пуфи",
    "catalog.chaises": "Шезлонги",
    "catalog.from": "від",
    "catalog.currency": "грн",
    "catalog.page.title": "Каталог меблів",
    "catalog.page.subtitle": "Понад 1000 моделей преміальних меблів для вашого інтер'єру",
    "catalog.showing": "Показано",
    "catalog.of": "з",
    "catalog.products": "товарів",

    // News
    "news.title": "Новини та події",
    "news.link": "Всі новини",
    "news.category": "Новини",
    "news.advice": "Поради",
    "news.article1": "Преміум клас диванів: як зробити стильне і комфортне вкладення",
    "news.article2": "Дивани в моді: погляд у майбутнє інтер'єрного дизайну",
    "news.article3": "Як вибрати меблі для вітальні: поради дизайнера",

    // Footer
    "footer.desc": "Унікальний дизайн, увага до деталей, високий рівень комфорту, eco-friendly.",
    "footer.nav": "Навігація",
    "footer.categories": "Категорії",
    "footer.contacts": "Контакти",
    "footer.privacy": "Політика конфіденційності",
    "footer.terms": "Умови використання",
    "footer.rights": "Всі права захищені.",
    "footer.address": "м. Київ, вул. Прикладна, 123",
  },
  ru: {
    // Nav
    "nav.catalog": "Каталог",
    "nav.about": "О компании",
    "nav.production": "Производство",
    "nav.news": "Новости",
    "nav.contacts": "Контакты",
    "nav.callback": "Перезвоните мне",

    // Hero
    "hero.subtitle": "Премиальная мебель",
    "hero.title.line1": "Детали,",
    "hero.title.line2": "имеющие значение",
    "hero.watch": "Смотреть видео",

    // About
    "about.title": "Изготовление мягкой мебели на заказ",
    "about.text": "Мягкая мебель — уникальный дизайн, внимание к деталям, высокий уровень комфорта, eco-friendly. История компании берёт начало в 2007 году с идеи создания качественного продукта в сфере дизайна и мебельной индустрии.",
    "about.stat1.label": "лет",
    "about.stat1.sub": "с вами",
    "about.stat2.label": "шоурумов",
    "about.stat2.sub": "в Европе",
    "about.stat3.label": "тыс",
    "about.stat3.sub": "клиентов",
    "about.stat4.label": "тыс",
    "about.stat4.sub": "изделий выполнено",

    // Features
    "features.detail.title": "Внимание к деталям",
    "features.detail.text": "Мы проектируем мебель для комфортной и стильной жизни в современном мире, которая способна превратить ваш отдых в настоящее наслаждение. Мы доводим до совершенства каждую модель, разрабатывая идеальную конструкцию и подбирая оптимальное сочетание материалов.",
    "features.eco.title": "Вдохновляясь природой",
    "features.eco.text": "Мы тщательно отбираем материалы среди европейских и украинских производителей. Мы отдаём предпочтение исключительно качественным и экологически чистым материалам — таким образом заботимся не только о вашем здоровье, но и об окружающей среде.",
    "features.link": "О производстве",

    // Catalog
    "catalog.title": "Наша продукция",
    "catalog.text": "Мы постоянно экспериментируем с различными материалами, тестируем новейшие технологии производства мебели, воплощаем в жизнь уникальное видение комфорта и дизайна.",
    "catalog.link": "Перейти в каталог",
    "catalog.all": "Все",
    "catalog.sofas": "Диваны",
    "catalog.beds": "Кровати",
    "catalog.chairs": "Кресла",
    "catalog.tables": "Столы",
    "catalog.poufs": "Пуфы",
    "catalog.chaises": "Шезлонги",
    "catalog.from": "от",
    "catalog.currency": "грн",
    "catalog.page.title": "Каталог мебели",
    "catalog.page.subtitle": "Более 1000 моделей премиальной мебели для вашего интерьера",
    "catalog.showing": "Показано",
    "catalog.of": "из",
    "catalog.products": "товаров",

    // News
    "news.title": "Новости и события",
    "news.link": "Все новости",
    "news.category": "Новости",
    "news.advice": "Советы",
    "news.article1": "Премиум класс диванов: как сделать стильное и комфортное вложение",
    "news.article2": "Диваны в моді: взгляд в будущее интерьерного дизайна",
    "news.article3": "Как выбрать мебель для гостиной: советы дизайнера",

    // Footer
    "footer.desc": "Уникальный дизайн, внимание к деталям, высокий уровень комфорта, eco-friendly.",
    "footer.nav": "Навигация",
    "footer.categories": "Категории",
    "footer.contacts": "Контакты",
    "footer.privacy": "Политика конфентициальности",
    "footer.terms": "Условия использования",
    "footer.rights": "Все права защищены.",
    "footer.address": "г. Киев, ул. Примерная, 123",
  },
};

const I18nContext = createContext<I18nContextType | null>(null);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("uk");

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
};
