import React, {
  useContext
} from "react";
import {
  Linking,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Entypo } from "@expo/vector-icons";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";

export function AppInfoView() {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(AppInfoViewStyle, themeSettings);

  return (
    <View style={styles.appInfoContainer}>
      <Image
        source={require("../../../../assets/appLogo.png")}
        style={styles.logoStyle}
      />
      <Text style={styles.paragraph}>{t("katjingText")}</Text>
      <View style={styles.linkView}>
        <TouchableOpacity
          style={styles.linkViewInner}
          onPress={() => {
            Linking.openURL(t("appLink"));
          }}
        >
          <View style={styles.linkTextView}>
            <Entypo name="export" size={20} color="black" />
            <Text style={styles.linkText}>{t("appLink")}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const AppInfoViewStyle = (context) => StyleSheet.create({
  appInfoContainer: {
    flex: 1,
    marginTop: context.landscape ? 56 : 0,  // make containers align in landscape mode
    marginRight: context.landscape ? context.smallSpacing : 0,
    alignItems: "center",
    justifyContent: "center",
  },
  logoStyle: {
    margin: context.mediumSpacing,
    width: "230",
    height: "60",
    alignSelf: "center",
  },
  linkView: {
    margin: context.mediumSpacing,
    alignContent: "center",
    alignItems: "center",
  },
  linkViewInner: {
    padding: context.smallSpacing,
    borderColor: context.textColorComplementary,
    padding: context.smallSpacing,
    borderWidth: 1,
    borderRadius: 10,
  },
  linkTextView: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  linkText: {
    color: context.textColor,
    fontSize: context.fontSize,
    paddingLeft: context.smallSpacing,
    textAlign: "center",
  },
});
