import React, {
  useContext,
  useState,
  useMemo,
} from "react";
import { useWindowDimensions } from "react-native";
import {
  Dimensions,
  StyleSheet,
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
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";


export function Home(props) {
  const { t } = useTranslation();

  /**
   * OK - so there is a problem with handling landscape changes and it takes
   * a lot of code to do it without remounting the component and keeping it
   * efficient. I'd would have loved this to be part of the context but it is
   * too slow.
   */

  const { width, height } = useWindowDimensions();
  const { themeSettings } = useContext(ThemeContext);
  const [vw, setVw] = useState(width);
  const [vh, setVh] = useState(height);
  const [ themeSettingsState, setThemeSettingsState ] = useState(themeSettings);

  const landscape = ThemeService.isLandscape(vw, vh);

  const styles = useMemo(() => {
    const newThemeSettingsState = {
      ...themeSettingsState,
      layoutDirection: landscape ? "row" : "column",
      landscape,
    }
    console.log("ThemeService.getStyle", newThemeSettingsState);
    setThemeSettingsState(newThemeSettingsState);
    return ThemeService.getStyle(homeStyle, newThemeSettingsState);
  }, [themeSettings, landscape, vw, vh]);

  return (
    <View
      style={styles.container}
      key={landscape ? "land" : "port"} // tvingar remount vid byte
      onLayout={e => {
        console.log("onLayout", e.nativeEvent.layout);
        const { width: w, height: h } = e.nativeEvent.layout;
        setVw(w); setVh(h);
      }}
    >
      <ScrollView
        style={styles.pageContainer}>
        <View style={styles.container}>
          <Text style={styles.homeHeader}>{t("aboutHeaderText")}</Text>
          <Text style={styles.homeHeadertext}>{t("aboutText")}</Text>
          <UpgradeView navigation={props.navigation}></UpgradeView>
          <GetStartedView navigation={props.navigation}></GetStartedView>
          <View style={styles.partsContainer}>
            <View style={styles.appInfoView}><AppInfoView/></View>
            <View style={styles.companyInfoView}><CompanyInfoView/></View>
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

export const homeStyle = (context) => ({
  footer: {
    backgroundColor: context.backgroundColorComplementary,
  },
  copyrightPrint: {
    color: context.textColorComplementary,
    fontSize: context.fontSize,
    fontFamily: context.fontFamily,
    marginTop: context.smallSpacing,
    textAlign: "center",
  },
  homeHeader: {
    fontSize: context.headerFontSize,
    color: context.mainColor,
    fontFamily: context.headerFontFamily,
    marginTop: context.mediumSpacing,
    textAlign: "center",
  },
  homeHeadertext: {
    fontSize: context.fontSize,
    fontFamily: context.fontFamily,
    marginTop: context.smallSpacing,
    marginBottom: context.mediumSpacing,
    textAlign: "center",
  },
  partsContainer: {
    flexDirection: context.layoutDirection,
    margin: context.mediumSpacing,
    flex: 1,
    alignItems: "center",
  },
  appInfoView: {
    flex: 1,
    marginRight: context.landscape ? context.mediumSpacing : 0,
  },
  companyInfoView: {
    flex: 1,
    marginLeft: context.landscape ? context.mediumSpacing : 0,
  },
});