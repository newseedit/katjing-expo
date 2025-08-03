//import 'intl-pluralrules';
import { registerRootComponent } from 'expo';

import Navigator from "./src/components/Navigator";
import "setimmediate"
import { AppProviders } from './AppProviders'; // Import AppProviders

export default function App() { 
 
  return (
    <>
        <AppProviders>
          <Navigator />
        </AppProviders>
    </>
  );
}

registerRootComponent(App);

