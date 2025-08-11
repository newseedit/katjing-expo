import React, {
  useContext
} from "react";
import {
  Linking,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import { useTranslation } from "react-i18next";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";
import CustomButton from "../../../components/CustomButton";

export function CompanyInfoView() {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(companyInfoViewStyle, themeSettings);

  return (
    <View style={styles.companyContainer}>
      {/* Add the newseed logo here*/}
      <Image 
        source={require("../../../../assets/newseedLogo.png")}
        style={styles.logoStyle}
      />
      <Text style={styles.paragraph}>{t("companyText")}</Text>
      <View style={styles.linkView}>
        <CustomButton
          icon="export"
          styleContainer={[styles.button, styles.buttonLink]}
          styleLabel={[styles.buttonText, styles.buttonTextLink]}
          label={t("companyLink")}
          onPress={() => {
            Linking.openURL(t("companyLink"));
          }}
        />
      </View>
    </View>
  );
}

const companyInfoViewStyle = (context) => StyleSheet.create({
  companyContainer: {
    marginLeft: context.landscape ? context.smallSpacing : 0,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoStyle: {
    margin: context.mediumSpacing,
    width: "207",
    height: "95",
    alignSelf: "center",
  },
  linkView: {
    margin: context.mediumSpacing,
    alignContent: "center",
    alignItems: "center",
  },
});
