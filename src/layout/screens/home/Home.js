import React, {
  useContext
} from "react";
import {
  View,
  Text,
  SafeAreaView
} from "react-native";
import { AppInfoView } from "./AppInfoView";
import { CompanyInfoView } from "./CompanyInfoView";
import { GetStartedView } from "./GetStartedView";
import { UpgradeView } from "./UpgradeView";
import { ScrollView } from "react-native-gesture-handler";
import { useTranslation } from "react-i18next";
import { KATJING_VERSION, KATJING_COPYRIGHT_DATE } from "../../../../AppConstants";
import { styles as homeStyle } from "./HomeStyle";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";


export function Home(props) {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(homeStyle, themeSettings);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}>
        <View style={styles.container}>
          <Text style={styles.homeHeader}>{t("aboutHeaderText")}</Text>
          <Text style={styles.homeHeadertext}>{t("aboutText")}</Text>
          <UpgradeView navigation={props.navigation}></UpgradeView>
          <GetStartedView navigation={props.navigation}></GetStartedView>
          <View style={styles.partsContainer}>
            <AppInfoView></AppInfoView>
            <CompanyInfoView></CompanyInfoView>
          </View>
        </View>
      </ScrollView>
      <SafeAreaView style={styles.footer}>
        <Text style={styles.copyrightPrint}>{
          t("aboutFinePrint", {
            version: KATJING_VERSION,
            date: KATJING_COPYRIGHT_DATE
          })}
        </Text>
      </SafeAreaView>
    </View>
  );
}
