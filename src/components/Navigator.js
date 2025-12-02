import React, { useContext, useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { AntDesign } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import CustomDrawerContent from "../components/CustomDrawerContent";
import { Report } from "../layout/screens/report/Report";
import { ThemeContext } from "../context/ThemeContext";
import * as Linking from 'expo-linking';
import { useNavigationContainerRef } from '@react-navigation/native';


// Screens
import { Home } from "../layout/screens/home/Home";
import { Settings } from "../layout/screens/settings/Settings";
import { Payment } from "../layout/screens/payment/Payment";
import { ChildLockView } from "../layout/screens/settings/ChildLockView";
import { UpgradeView } from "../layout/screens/home/UpgradeView";
import { ExportSettings } from "../layout/screens/settings/ExportSettings";
import { ImportSettings } from "../layout/screens/settings/ImportSettings";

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

    </Drawer.Navigator>

  );
}

export default function SideBarNavigator() {
  const navigationRef = useNavigationContainerRef();
  const { themeSettings } = useContext(ThemeContext);
  const [forcedImportJwt, setForcedImportJwt] = useState(null);

  // Linking config
  const linking = {
    prefixes: ['https://katjing.newseed.se', 'katjing://'],
    config: {
      screens: {
        ImportSettings: 'app/share-settings/:jwt',
        Home: 'home',
        Settings: 'settings',
        Payment: 'payment',
        Report: 'report'
      },
    },
  };

  // Handle deep links both on cold start and foreground
  useEffect(() => {
    const handleUrl = (url) => {
      console.log("Deep link URL received:", url);
      const parsed = Linking.parse(url);
      console.log("Parsed:", parsed);

      // If using Expo Dev Client, the real link is inside queryParams.url
      let actualUrl = parsed.queryParams?.url ?? url;

      const parsedActual = Linking.parse(actualUrl);
      console.log("Actual parsed:", parsedActual);

      const match = parsedActual.path?.match(/^app\/share-settings\/(.+)$/);
      if (match) {
        const jwt = match[1];
        console.log("Forced JWT extracted:", jwt);
        setForcedImportJwt(jwt);
      }
    };



    // Cold start
    Linking.getInitialURL().then((url) => {
      if (url) handleUrl(url);
    });

    // Foreground links
    const sub = Linking.addEventListener('url', ({ url }) => {
      handleUrl(url);
    });

    return () => sub.remove();
  }, []);

  return (
    <UpgradeView>
      {forcedImportJwt ? (
        <ImportSettings
          forcedJwt={forcedImportJwt}
          onClose={() => setForcedImportJwt(null)}
        />
      ) : (
        <NavigationContainer linking={linking} ref={navigationRef}>
          <DrawerNavigator />
        </NavigationContainer>
      )}
    </UpgradeView>
  );
}
