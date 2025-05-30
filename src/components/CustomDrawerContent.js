import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useTranslation } from "react-i18next";

const CustomDrawerContent = (props) => {
  const { t } = useTranslation();
  return (
    <DrawerContentScrollView {...props}>
      {/* Title at the top of the drawer */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{t("sideBarHeader")}</Text>

      </View>


      {/* List of drawer items */}
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    marginTop: 10, // Space above the title
    padding: 16,
    backgroundColor: "#FFFFFF", // White background
    alignItems: "center",
    marginBottom: 30, // Space below the title
  },
  title: {
    color: "#457F24", // White text
    fontSize: 26,
    fontWeight: "bold",
  },
});
export default CustomDrawerContent;
