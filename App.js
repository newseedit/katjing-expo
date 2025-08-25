//import 'intl-pluralrules';
import { registerRootComponent } from 'expo';

import Navigator from "./src/components/Navigator";
import "setimmediate"
import { AppProviders } from './AppProviders'; // Import AppProviders
import React, { useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import { Platform } from "react-native";


export default function App() { 
 
  
  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setVisibilityAsync('hidden');
       NavigationBar.setBehaviorAsync('immersive');
    }
  }, []);
 
 
  return (
    <>
        <AppProviders>
          {/* Hide the status bar on Android */}
          <StatusBar hidden={Platform.OS === 'android'} />
          <Navigator />
        </AppProviders>
    </>
  );
}

registerRootComponent(App);

