import React, {
  useContext,
  useState,
  useMemo,
} from "react";
import {
  View,
  Text,
  SafeAreaView,
  useWindowDimensions
} from "react-native";
import { AppInfoView } from "./AppInfoView";
import { CompanyInfoView } from "./CompanyInfoView";
import { GetStartedView } from "./GetStartedView";
import { SocialMediaView } from "./SocialMediaView";
import { ScrollView } from "react-native-gesture-handler";
import { useTranslation } from "react-i18next";
import { KATJING_VERSION, KATJING_COPYRIGHT_DATE } from "../../../../AppConstants";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import { useSafeAreaInsets } from 'react-native-safe-area-context';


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
  const insets = useSafeAreaInsets();

  const landscape = ThemeService.isLandscape(vw, vh);

  const styles = useMemo(() => {
    const newThemeSettingsState = {
      ...themeSettingsState,
      layoutDirection: landscape ? "row" : "column",
      landscape,
    }
    setThemeSettingsState(newThemeSettingsState);
    return ThemeService.getStyle(homeStyle, newThemeSettingsState);
  }, [themeSettings, landscape, vw, vh]);

  return (
    <View
      style={styles.container}
      key={landscape ? "land" : "port"} // tvingar remount vid byte
      onLayout={e => {
        const { width: w, height: h } = e.nativeEvent.layout;
        setVw(w); setVh(h);
      }}
    >
      <ScrollView
        style={styles.pageContainer}
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={{ paddingBottom: 64 }} // Add extra space at the end
      >
        <SafeAreaView style={styles.container}>
          <Text style={styles.homeHeader}>{t("aboutHeaderText")}</Text>
          <Text style={styles.homeHeadertext}>{t("aboutText")}</Text>
          <GetStartedView navigation={props.navigation}></GetStartedView>
          <SocialMediaView/>
          <View style={styles.partsContainer}>
            <View style={styles.appInfoView}><AppInfoView/></View>
            <View style={styles.companyInfoView}><CompanyInfoView/></View>
          </View>
        </SafeAreaView>
      </ScrollView>
      <SafeAreaView style={[styles.footer, { paddingBottom: insets.bottom }]}>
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
    fontSize: context.headerFontSize*2,
    color: context.mainColor,
    fontFamily: context.headerFontFamily,
    marginTop: context.mediumSpacing,
    textAlign: "center",
  },
  homeHeadertext: {
    fontSize: context.fontSize*2,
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