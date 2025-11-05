import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { AntDesign } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import CustomDrawerContent from "../components/CustomDrawerContent";
import { Report } from "../layout/screens/report/Report";
import { ThemeContext } from "../context/ThemeContext";
import * as Linking from 'expo-linking';


// Screens
import { Home } from "../layout/screens/home/Home";
import { Settings } from "../layout/screens/settings/Settings";
import { Payment } from "../layout/screens/payment/Payment";
import { ChildLockView } from "../layout/screens/settings/ChildLockView";
import { UpgradeView } from "../layout/screens/home/UpgradeView";
import { ExportSettings } from "../layout/screens/settings/ExportSettings";
import { ImportSettings } from "../layout/screens/settings/ImportSettings";
import { InAppQRScanner } from "../layout/screens/settings/InAppQrScanner"; 
// Custom Header
import { Header } from "../components/Header";

const Drawer = createDrawerNavigator();


function DrawerNavigator() {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);

  

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        header: (props) => <Header {...props} />,
        drawerLabelStyle: {
          fontSize: themeSettings.fontSize,
        },
        drawerActiveTintColor: themeSettings.backgroundColor,
        drawerActiveBackgroundColor: themeSettings.mainColor,
        drawerInactiveTintColor: themeSettings.mainColor,

        drawerIcon: ({ focused, color, size }) => {
          switch (route.name) {
            case 'Home':
              return <AntDesign name="home" size={size} color={color} />;
            case 'Settings':
              return <AntDesign name="setting" size={size} color={color} />;
            case 'Payment':
              return <AntDesign name="credit-card" size={size} color={color} />;
            case 'Report':
              return <AntDesign name="file-text" size={size} color={color} />
            default:
              return null;
          }
        },
      })}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="Payment"
        component={Payment}
        options={{ drawerLabel: t("navigationPayment") }}
      />
      <Drawer.Screen
        name="Settings"
        component={Settings}
        options={{ drawerLabel: t("navigationSettings") }}
      />
      <Drawer.Screen
        name="Report"
        component={Report}
        options={{ drawerLabel: t("navigationReport") }}
      />
      <Drawer.Screen
        name="Home"
        component={Home}
        options={{ drawerLabel: t("navigationInformation") }}
      />
      <Drawer.Screen
        name="ChildLock"
        component={ChildLockView}
        options={{
          drawerLabel: t(" "),
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="ExportSettings"
        component={ExportSettings}
        options={{
          drawerLabel: t(" "),
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="ImportSettings"
        component={ImportSettings}
        options={{
          drawerLabel: t(" "),
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="ScanQRCodeScreen"
        component={InAppQRScanner}
        options={{
          drawerLabel: t(" "),
          drawerItemStyle: { display: 'none' },
        }}
      />

    </Drawer.Navigator>

  );
}

export default function SideBarNavigator() {
  const prefix = Linking.createURL('/');
const linking = {
  prefixes: [prefix, 'myapp://'],
  config: {
    screens: {
      InAppQRScanner: 'Camera',
    },
  },
};
  return (
    <UpgradeView>
      <NavigationContainer linking={linking}>
        <DrawerNavigator />
      </NavigationContainer>
    </UpgradeView>
  );
}
