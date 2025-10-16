import React, { useContext} from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useTranslation } from "react-i18next";
import Ionicons from "react-native-vector-icons/Ionicons"; 
import { AntDesign } from "@expo/vector-icons";
import ThemeService from "../services/ThemeService";
import { ThemeContext } from "../context/ThemeContext";

const CustomDrawerContent = (props) => {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(drawerContentStyle, themeSettings);
  return (
    <DrawerContentScrollView {...props}>
      {/* Title at the top of the drawer */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{t("sideBarHeader")}</Text>
         <TouchableOpacity onPress={() => props.navigation.closeDrawer()}>
          <AntDesign name="close" size={(themeSettings.fontSize*2)} color={themeSettings.mainColor} />
        </TouchableOpacity>

      </View>


      {/* List of drawer items */}
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
};

const drawerContentStyle = (context) => ({
  titleContainer: {
    padding: context.largeSpacing,
    backgroundColor: context.backgroundColor,
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: context.largeSpacing,
    flexDirection: "row",
  },
  title: {
    color: context.mainColor,
    fontSize: context.fontSize * 2,
    fontWeight: "bold",
    textAlign: "center",
    flex: 1, // Allow title to take available space
    justifyContent: "center",
  },
});
export default CustomDrawerContent;

