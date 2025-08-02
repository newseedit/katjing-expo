import i18n from './src/services/i18n';
import { RootSiblingParent } from 'react-native-root-siblings';
import { I18nextProvider } from 'react-i18next'; // Import I18nextProvider
import { SettingsProvider } from "./src/context/SettingsContext";
import { ThemeProvider } from "./src/context/ThemeContext";

export const AppProviders = ({ children }) => (
  <I18nextProvider i18n={i18n}>
    <RootSiblingParent>
      <SettingsProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </SettingsProvider>
    </RootSiblingParent>
  </I18nextProvider>
);