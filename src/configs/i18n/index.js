import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import fa from "../../assets/data/locales/fa.json";
import en from "../../assets/data/locales/en.json";
import fr from "../../assets/data/locales/fr.json";
import de from "../../assets/data/locales/de.json";
import pt from "../../assets/data/locales/pt.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fa: { translation: fa },
      en: { translation: en },
      fr: { translation: fr },
      de: { translation: de },
      pt: { translation: pt },
    },
    lng: localStorage.getItem("i18nextLng") || "fa",
    fallbackLng: "fa",
    supportedLngs: ["fa", "en", "fr", "de", "pt"],
    load: "languageOnly",
    detection: {
      caches: ["localStorage"],
    },
    debug: false,
    keySeparator: false,
    react: {
      useSuspense: false,
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;