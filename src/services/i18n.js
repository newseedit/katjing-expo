import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import sv from './lang/sv.json';
import en from './lang/en.json';
import dk from './lang/dk.json';
import fi from './lang/fi.json';

// check if production mode
const isProduction = process.env.NODE_ENV === 'production';
let missingKeys = [];
let allKeys = [];

i18n
  .use(XHR)
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init(
    {
      missingKeyHandler: function (lngs, ns, key) {
        missingKeys.push(key);
        console.log('missingKeyHandler', missingKeys);
      },
      fallbackLng: 'sv',
      debug: isProduction ? false : true,
      keySeparator: '::',
      nsSeparator: ':::',
      interpolation: {
        escapeValue: false, // not needed for react as it escapes by default
      },
      resources: {
        sv: {
          translation: sv,
        },
        en: {
          translation: en,
        },
        dk: {
          translation: dk,
        },
        fi: {
          translation: fi,
        },
      },
    },
    function () {
      Object.keys(i18n.store.data).forEach(function (lng) {
        Object.keys(i18n.store.data[lng]).forEach(function (ns) {
          const keys = i18n.store.data[lng][ns];
          allKeys.push(...Object.keys(keys));
        });
      });
      // Filter the list of all possible keys for those that are missing
      missingKeys.push(...allKeys.filter(key => !i18n.exists(key)));
      console.log('missingKeys', JSON.stringify(missingKeys, null, 2));
    }
  );

console.log('missingKeys', JSON.stringify(missingKeys, null, 2));

export default i18n;
