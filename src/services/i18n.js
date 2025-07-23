import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization'; // Use expo-localization for detecting device language
import svjson from './lang/sv.json'; // Swedish translations
import enjson from './lang/en.json'; // English translations
import dkjson from './lang/dk.json'; // Danish translations
import fijson from './lang/fi.json'; // Finnish translations

// Define your translations object
const supportedLanguages = {
  en: { translation: enjson },
  sv: { translation: svjson },
  dk: { translation: dkjson },
  fi: { translation: fijson },
};


const getDefaultLanguage = () => {
  const locales = Localization.getLocales();
  // if locales is an array then iterate through it and return the first language that is available in resources
  if (Array.isArray(locales) && locales.length > 0) {
    for (const locale of locales) {
      const language = locale.languageCode; // Get the language code (e.g., 'en', 'sv')
      if (supportedLanguages[language]) {
        return language; // Return the first available language
      }
    }
  }
  // Fallback, the old deprecated way - may be removed in the future
  if (Localization.locale) {
    // Check if the device locale is one of the supported languages
    const language = Localization.locale.split('-')[0]; // Get the language code (e.g., 'en', 'sv')
    if (supportedLanguages[language]) {
      return language; // Return the device language if available
    }
  }
  // Default to English if no match is found
  return 'en';
};

// Check if i18next is already initialized
if (!i18n.isInitialized) {
  // Initialize i18next
  i18n
    .use(initReactI18next) // Pass the i18n instance to react-i18next
    .init({
      compatibilityJSON: 'v3',
      resources: supportedLanguages,
      lng: getDefaultLanguage(), // Get initial language from device locale
      fallbackLng: 'en', // Fallback language if the detected language is not available
      interpolation: {
        escapeValue: false, // React already does escaping
      },
      debug: process.env.NODE_ENV !== 'production', // Enable debug mode in development
    });
}

export default i18n;