import React, { useContext } from "react";
import { NavigationContainer, DrawerActions } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { AntDesign } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { SwishProvider, SwishContext } from "../Layout/screens/settings/swishContext";
import CustomDrawerContent from "../components/CustomDrawerContent";
import { Report } from "../Layout/screens/report/Report";


// Screens
import { Home } from "../Layout/screens/home/Home";
import { Settings } from "../Layout/screens/settings/Settings";
import { Payment } from "../Layout/screens/payment/Payment";

// Custom Header
import { Header } from "../components/Header";
import { ToastKatjing } from "../services/Toast";

const Drawer = createDrawerNavigator();
const Switch = createMaterialTopTabNavigator();
const Stack = createStackNavigator();

// function StackNavigatorSettings() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Settings" component={Settings} />
//       <Stack.Screen name="Home" component={Home} />
//     </Stack.Navigator>
//   );
// }

// function StackNavigatorPayment() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Payment" component={Payment} />
//       <Stack.Screen name="Home" component={Home} />
//     </Stack.Navigator>
//   );
// }

function DrawerNavigator() {
  const { t } = useTranslation();
  const { isSwishSaved } = useContext(SwishContext);
  return (
    <Drawer.Navigator
      screenOptions={({ route }) => ({

        header: (props) => <Header {...props} />,
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: 'bold',
        },
        drawerActiveTintColor: '#FFFFFF', // Selected icon/text color (green)
        drawerActiveBackgroundColor: '#457F24', // Selected background (white)
        drawerInactiveTintColor: '#457F24', // Inactive icon/text color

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
        name="Settings"
        component={Settings}
        options={{ drawerLabel: t("navigationSettings") }}
      />
      <Drawer.Screen
        name="Payment"
        component={Payment}
        options={{ drawerLabel: t("navigationPayment") }}
        listeners={({ navigation }) => ({
          drawerItemPress: (e) => {
            if (!isSwishSaved) {
            //  e.preventDefault(); // Prevent navigation
              ToastKatjing(t("errorSaveQRcode")); // Show error
            }
          },
        })}

      />
      <Drawer.Screen
        name="Report"
        component={Report}
        />
      <Drawer.Screen
        name="Home"
        component={Home}
        options={{ drawerLabel: t("navigationInformation") }}
      />

    </Drawer.Navigator>

  );
}



// function SwitchNavigator() {
//   const { t } = useTranslation();
//   const { isSwishSaved } = useContext(SwishContext);

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <Switch.Navigator
//         screenOptions={({ route, navigation }) => ({
//           headerShown: false,
//           tabBarIcon: ({ color }) => {
//             if (route.name === "navigationSettings") {
//               return <AntDesign name="setting" size={24} color={color} />;
//             } else if (route.name === "navigationPayment") {
//               return <AntDesign name="shoppingcart" size={24} color={color} />;
//             }
//           },
//           tabBarInactiveTintColor: "#DDD",
//           tabBarActiveTintColor: "#FFF",
//           tabBarStyle: {
//             backgroundColor: "#457F24",
//             borderTopWidth: 0,
//           },
//           tabBarIndicatorStyle: {
//             backgroundColor: "#ffffff",
//           },
//         })}
//         tabBarPosition="bottom"
//       >
//         <Switch.Screen
//           name="navigationSettings"
//           component={StackNavigatorSettings}
//           options={{ tabBarLabel: t("navigationSettings") }}
//         />
//         <Switch.Screen
//           name="navigationPayment"
//           component={StackNavigatorPayment}
//           options={{ tabBarLabel: t("navigationPayment") }}
//           listeners={({ navigation }) => ({
//             tabPress: (e) => {
//               if (!isSwishSaved) {
//                 navigation.navigate("navigationSettings", {
//                   screen: "Settings",
//                   params: {
//                     message: t("errorSaveQRcode"),
//                     title: t("errorSaveQRcodeTitle"),
//                     buttonText: t("addSwishNow"),
//                   },
//                 });
//               }
//             },
//           })}
//         />
//       </Switch.Navigator>
//     </SafeAreaView>
//   );
// }

export default function SideBarNavigator() {
  return (
    <SwishProvider>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </SwishProvider>
  );
}
