import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useTranslation } from "react-i18next";
import Ionicons from "react-native-vector-icons/Ionicons"; 

const CustomDrawerContent = (props) => {
  const { t } = useTranslation();
  return (
    <DrawerContentScrollView {...props}>
      {/* Title at the top of the drawer */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{t("sideBarHeader")}</Text>
         <TouchableOpacity onPress={() => props.navigation.closeDrawer()}>
          <Ionicons name="close" size={24} color="#457F24" />
        </TouchableOpacity>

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
    justifyContent: "space-between",
    marginBottom: 30, // Space below the title
    flexDirection: "row",
  },
  title: {
    color: "#457F24", // White text
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    flex: 1, // Allow title to take available space
    justifyContent: "center",
  },
});
export default CustomDrawerContent;
