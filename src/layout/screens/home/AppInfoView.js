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
        source={require("../../../../assets/appLogo.png")}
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
    marginTop: 48,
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
});
