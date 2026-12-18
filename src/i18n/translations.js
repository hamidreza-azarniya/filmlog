export const supportedLanguages = ["en", "fa"];

export const defaultLanguage = "en";

export const languageStorageKey = "language";

/**
 * All visible copy lives here so components never hard-code strings.
 * Keys are shared between languages; `fa` can fall back to `en` if a key
 * is ever missing.
 */
export const translations = {
  en: {
    time: "en-USA",
    meta: {
      title: "Film Log — Discover Cinema",
    },
    nav: {
      ariaLabel: "Primary navigation",
      home: "Home",
      discover: "Discover",
      genres: "Genres",
      topRated: "Top Rated",
      collections: "Collections",
    },
    header: {
      searchFilms: "Search films",
      bookmarks: "Bookmarks",
      toggleMenu: "Toggle menu",
    },
    theme: {
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
    },
    language: {
      switchToPersian: "Switch to Persian",
      switchToEnglish: "Switch to English",
      persianName: "فارسی",
      persianShort: "فا",
      englishName: "English",
      englishShort: "EN",
    },
    search: {
      label: "Search",
      placeholder: "Search titles, directors, cast...",
      close: "Close search",
      suggestions: 'Try "Halo", "Park" or "Mirror"',
    },
    hero: {
      eyebrow: "Cover story · Issue 48",
      title: "The Quiet Horizon",
      description:
        "A cartographer mapping a dried salt sea discovers that the horizon itself is moving.",
      imageAlt: "Cinematic hero background",
      janer: ["Drama", "Science Fiction"],
      btn: "View details",
      btnIcon: "right",
    },
    thisweek: {
      ariaLabel: "THIS WEEK",
      title: "Trending now",
      btnAll: "Discover all",
    },
  },
  fa: {
    time: "fa-IR",
    meta: {
      title: "فیلم‌لاگ — کشف سینما",
    },
    nav: {
      ariaLabel: "ناوبری اصلی",
      home: "خانه",
      discover: "کاوش",
      genres: "ژانرها",
      topRated: "برترین‌ها",
      collections: "مجموعه‌ها",
    },
    header: {
      searchFilms: "جست‌وجوی فیلم",
      bookmarks: "فیلم‌های ذخیره‌شده",
      toggleMenu: "باز و بستن منو",
    },
    theme: {
      switchToLight: "تغییر به حالت روشن",
      switchToDark: "تغییر به حالت تاریک",
    },
    language: {
      switchToPersian: "تغییر به فارسی",
      switchToEnglish: "تغییر به انگلیسی",
      persianName: "فارسی",
      persianShort: "فا",
      englishName: "English",
      englishShort: "EN",
    },
    search: {
      label: "جست‌وجو",
      placeholder: "عنوان، کارگردان یا بازیگر را جست‌وجو کنید...",
      close: "بستن جست‌وجو",
      suggestions: "«هاله»، «پارک» یا «آینه» را امتحان کنید",
    },
    hero: {
      eyebrow: "گزارش ویژه · شماره ۴۸",
      title: "افق آرام",
      description:
        "نقشه‌نگاری که در حال نقشه‌برداری از دریای نمکی خشک‌شده است، درمی‌یابد که خودِ افق در حرکت است.",
      imageAlt: "پس‌زمینه سینمایی",
      janer: ["درام", "علمی تخیلی"],
      btn: "مشاهده جزئیات",
      btnIcon: "left",
    },
    thisweek: {
      ariaLabel: "این هفته",
      title: "ترند حال",
      btnAll: "کشف همه",
    },
  },
};

export const getTranslation = (language, key) =>
  key
    .split(".")
    .reduce(
      (value, part) => (value == null ? value : value[part]),
      translations[language],
    );

export const detectInitialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(languageStorageKey);
    if (supportedLanguages.includes(saved)) return saved;
  } catch {
    // localStorage can be unavailable (private mode / blocked storage).
  }
  return defaultLanguage;
};
