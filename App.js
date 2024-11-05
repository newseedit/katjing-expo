//import 'intl-pluralrules';
import { registerRootComponent } from 'expo';

import Navigator from "./src/components/Navigator";
import i18n from './src/services/i18n';
import { RootSiblingParent } from 'react-native-root-siblings';
import { I18nextProvider } from 'react-i18next'; // Import I18nextProvider
import "setimmediate"
import React, { useEffect } from 'react';

export default function App() {  
  console.log("App.js")

  return (
    <>
<I18nextProvider i18n={i18n}>
      <RootSiblingParent>
        <Navigator></Navigator>
      </RootSiblingParent>
      </I18nextProvider>
    </>
  );
}

registerRootComponent(App);

