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
import { Entypo } from "@expo/vector-icons";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";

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
        <TouchableOpacity
          style={styles.linkViewInner} 
          onPress={() => {
            Linking.openURL(t("companyLink"));
          }}
        >
          <View style={styles.linkTextView}>
            <Entypo name="export" size={20} color="black" />
            <Text style={styles.linkText} >
              {t("companyLink")}
            </Text>
          </View>
        </TouchableOpacity>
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
