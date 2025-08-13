import React, {
  useContext
} from "react";
import {
  Linking,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { useTranslation } from "react-i18next";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";
import CustomButton from "../../../components/CustomButton";

export function AppInfoView() {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(AppInfoViewStyle, themeSettings);

  return (
    <View style={styles.appInfoContainer}>
      <Image
        source={require("../../../assets/katjing_520x140.png")}
        style={styles.logoStyle}
      />
      <Text style={styles.paragraph}>{t("katjingText")}</Text>
      <View style={styles.linkView}>
        <CustomButton
          icon="export"
          styleContainer={[styles.button, styles.buttonLink]}
          styleLabel={[styles.buttonText, styles.buttonTextLink]}
          label={t("appLink")}
          onPress={() => {
            Linking.openURL(t("appLink"));
          }}
        />
      </View>
    </View>
  );
}

const AppInfoViewStyle = (context) => StyleSheet.create({
  appInfoContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoStyle: {
    width: "340",
    height: "92",
    alignSelf: "center",
    marginBottom: context.mediumSpacing,
  },
  linkView: {
    marginBottom: context.mediumSpacing,
    alignContent: "center",
    alignItems: "center",
  },
});
