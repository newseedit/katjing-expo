<<<<<<< Updated upstream
import Navigator from "./src/components/Navigator";
import './src/services/i18next';
=======
import 'intl-pluralrules';
import { registerRootComponent } from 'expo';
import Navigator from "./src/components/Navigator";
import i18n from './src/services/i18n.js';
>>>>>>> Stashed changes
import { RootSiblingParent } from 'react-native-root-siblings';
import "setimmediate"
import React, { useEffect } from 'react';

export default function App() {  
  console.log("App.js")

  return (
    <>
      <RootSiblingParent>
        <Navigator></Navigator>
      </RootSiblingParent>
    </>
  );
}

