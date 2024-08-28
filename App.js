import Navigator from "./src/components/Navigator";
import './src/services/i18next';
import { RootSiblingParent } from 'react-native-root-siblings';
import "setimmediate"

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

