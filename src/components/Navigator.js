import { NavigationContainer } from "@react-navigation/native";
import { Home } from "../Layout/screens/home/Home";
import { Settings } from "../Layout/screens/settings/Settings";
import { Payment } from "../Layout/screens/payment/Payment";
import { Report } from "../Layout/screens/report/Report";
import { AntDesign } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useTranslation } from "react-i18next";
import { Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Stack = createStackNavigator();
const Switch = createMaterialTopTabNavigator();

function StackNavigatorSettings() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Settings"
        component={Settings}
        options={{ tabBarLabel: "Settings!" }}
      ></Stack.Screen>
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ tabBarLabel: "Home!" }}
      ></Stack.Screen>
    </Stack.Navigator>
  );
}

function StackNavigatorPayment() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Settings"
        component={Payment}
        options={{ tabBarLabel: "Settings!" }}
      ></Stack.Screen>
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ tabBarLabel: "Home!" }}
      ></Stack.Screen>
    </Stack.Navigator>
  );
}

function StackNavigatorReport() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Report"
        component={Report}
        options={{ tabBarLabel: "Report!" }}
      />
    </Stack.Navigator>
  );
}

function SwitchNavigator() {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Switch.Navigator
        screenOptions={({ route, navigation }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            if (route.name === "navigationSettings") {
              return <AntDesign name="setting" size={24} color={color} />;
            } else if (route.name === "navigationPayment") {
              return <AntDesign name="shoppingcart" size={24} color={color} />;
            } else if (route.name === "navigationReport") {
              return <AntDesign name="filetext1" size={24} color={color} />
            }
          },
          tabBarInactiveTintColor: "#DDD",
          tabBarActiveTintColor: "#FFF",
          tabBarStyle: {
            backgroundColor: "#457F24",
            shadowColor: "#171717",
            shadowOffset: { width: 0, height: -1 },
            shadowOpacity: 0.2,
            shadowRadius: 3,
          },
          tabBarIndicatorStyle: {
            backgroundColor: "#ffffff",
          },
        })}
        tabBarPosition="bottom"
      >
        <Switch.Screen
          name="navigationSettings"
          component={StackNavigatorSettings}
          options={{ tabBarLabel: t("navigationSettings") }}
        />
        <Switch.Screen
          name="navigationPayment"
          component={StackNavigatorPayment}
          options={{ tabBarLabel: t("navigationPayment") }}
        />
        <Switch.Screen
          name="navigationReport"
          component={StackNavigatorReport}
          options={{ tabBarLabel: t("navigationReport") }}
        />
      </Switch.Navigator>
    </SafeAreaView>
  );
}

export default function Navigator() {
  return (
    <NavigationContainer>
      <SwitchNavigator />
    </NavigationContainer>
  );
}
