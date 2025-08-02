//import 'intl-pluralrules';
import { registerRootComponent } from 'expo';

import Navigator from "./src/components/Navigator";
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
        <AppProviders>
          <Navigator />
        </AppProviders>
    </>
  );
}

registerRootComponent(App);

