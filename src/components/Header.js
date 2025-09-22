import React, { useContext } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Pressable } from "react-native";
import { AntDesign } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import ThemeService from "../services/ThemeService";
import { ThemeContext } from "../context/ThemeContext";
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export function Header(props) {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(headerStyles, themeSettings);
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={[styles.headerContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor={themeSettings.mainColor} barStyle="light-content" />
      {/* Hamburger Icon */}
      <Pressable
        onPress={() => {
          navigation.dispatch(DrawerActions.toggleDrawer());
        }}
        style={{ marginLeft: 20, marginTop: 4 }}
      >
        <AntDesign name="menu-fold" size={30} color="white" />
      </Pressable>

      {/* Text Info */}
      <View style={styles.headerTextContainer}>
        <Text style={styles.headertext1}>
          {t("appNamePart1")}
        </Text>
        <Text style={styles.headertext2}>
          {t("appNamePart2")}
        </Text>
        <Text style={styles.headerInfoText}>
          {t("appInfo")}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const headerStyles = (context) => StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    backgroundColor: context.mainColor,
    paddingVertical: 0,
    justifyContent: 'space-between',

  },
  headerTextContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
  },
  headertext1: {
    fontSize: 28,
    paddingTop: 0,
    paddingBottom: 5,
    color: context.textColorInverted,
    fontFamily: "Helvetica",
    fontWeight: "bold"
  },
  headertext2: {
    fontSize: 18,
    paddingLeft: 0,
    paddingTop: 10,
    paddingBottom: 5,
    color: context.textColorInverted,
    fontFamily: "Helvetica",
    fontWeight: "bold"
  },
  headerInfoText: {
    fontSize: 15,
    paddingLeft: 6,
    paddingTop: 10,
    paddingBottom: 5,
    color: context.textColorInverted,
    fontFamily: "Avenir",
  },
});
