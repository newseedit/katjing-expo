//import 'intl-pluralrules';
import { registerRootComponent } from 'expo';

import Navigator from "./src/components/Navigator";
import i18n from './src/services/i18n';
import { RootSiblingParent } from 'react-native-root-siblings';
import { I18nextProvider } from 'react-i18next'; // Import I18nextProvider
import "setimmediate"
import React, { useEffect } from 'react';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as NavigationBar from 'expo-navigation-bar';
import { Platform } from "react-native";
import { AppProviders } from './AppProviders'; // Import AppProviders

export default function App() { 
  useEffect(() => {
    // Lock the screen orientation to landscape
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    if (Platform.OS === 'android') {
      NavigationBar.setVisibilityAsync('hidden');
    }
  }, []);
 
  return (
    <>
      <I18nextProvider i18n={i18n}>
      <RootSiblingParent>
        <AppProviders>
          <Navigator />
        </AppProviders>
      </RootSiblingParent>
      </I18nextProvider>
    </>
  );
}

registerRootComponent(App);

