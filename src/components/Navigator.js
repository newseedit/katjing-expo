import React, { useContext } from "react";
import { NavigationContainer, DrawerActions } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { AntDesign } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { SwishProvider, SwishContext } from "../layout/screens/settings/swishContext";
import CustomDrawerContent from "../components/CustomDrawerContent";
import { Report } from "../layout/screens/report/Report";


// Screens
import { Home } from "../layout/screens/home/Home";
import { Settings } from "../layout/screens/settings/Settings";
import { Payment } from "../layout/screens/payment/Payment";

// Custom Header
import { Header } from "../components/Header";
import { ToastKatjing } from "../services/Toast";

const Drawer = createDrawerNavigator();
const Switch = createMaterialTopTabNavigator();
const Stack = createStackNavigator();

function DrawerNavigator() {
  const { t } = useTranslation();
  const { isSwishSaved } = useContext(SwishContext);
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        header: (props) => <Header {...props} />,
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: 'bold',
        },
        drawerActiveTintColor: '#FFFFFF', 
        drawerActiveBackgroundColor: '#457F24',
        drawerInactiveTintColor: '#457F24', 

        drawerIcon: ({ focused, color, size }) => {
          switch (route.name) {
            case 'Home':
              return <AntDesign name="home" size={size} color={color} />;
            case 'Settings':
              return <AntDesign name="setting" size={size} color={color} />;
            case 'Payment':
              return <AntDesign name="creditcard" size={size} color={color} />;
            case 'Report':
              return <AntDesign name="filetext1" size={size} color={color} />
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

    </Drawer.Navigator>

  );
}

export default function SideBarNavigator() {
  return (
    <SwishProvider>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </SwishProvider>
  );
}
