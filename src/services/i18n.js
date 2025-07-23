import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization'; // Use expo-localization for detecting device language
import sv from './lang/sv.json'; // Swedish translations
import en from './lang/en.json'; // English translations
import dk from './lang/dk.json'; // Danish translations
import fi from './lang/fi.json'; // Finnish translations

// Define your translations object
const resources = {
  en: { translation: en },
  sv: { translation: sv },
  dk: { translation: dk },
  fi: { translation: fi },
};

// Initialize i18next
i18n
  .use(initReactI18next) // Pass the i18n instance to react-i18next
  .init({
    compatibilityJSON: 'v3',
    resources,
    lng: Localization.locale, // Set initial language from device locale
    fallbackLng: 'en', // Fallback language if the detected language is not available
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    debug: process.env.NODE_ENV !== 'production', // Enable debug mode in development
  });

export default i18n;