import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';// Use expo-localization for detecting device language
import sv from './lang/sv.json'; // Swedish translations
import en from './lang/en.json'; // English translations
import dk from './lang/dk.json'; // Danish translations
import fi from './lang/fi.json'; // Finnish translations

// Define your translations object


// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      sv: { translation: sv },
      dk: { translation: dk },
      fi: { translation: fi },
    },
    lng: 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    debug: true,
  });

export default i18n;
