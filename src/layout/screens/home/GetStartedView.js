import {
  Linking,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTranslation } from "react-i18next";
import {
  useContext
} from "react";
import { SettingsContext } from "../../../context/SettingsContext";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";
import CustomButton from "../../../components/CustomButton";

export function GetStartedView(props) {
  const { t } = useTranslation();
  const { itemList } = useContext(SettingsContext);
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(getStartedStyles, themeSettings);

const includeFirstTimeText = () => {
    if (itemList.length == 0) {
        return (
        <View style={styles.container}>
            <Text style={styles.textFirstTimeBold}>{t("GetStartedFirstTime")}</Text>
            <View style={styles.linkView}>
              <CustomButton
                styleContainer={styles.button}
                styleLabel={styles.buttonText}
                label={t("settingsHeader")}
                onPress={() => {
                  props.navigation.navigate("Settings");
                }}
              />
            </View>
        </View>);
    }
    else {    
        return null;
    } 
}


  return (
    <View style={styles.container}>
      {includeFirstTimeText()}
      <Text style={styles.getStartedText}>{t("GetStartedText")}</Text>
      <View style={styles.linkView}>
        <CustomButton
          icon="export"
          styleContainer={[styles.button, styles.buttonLink]}
          styleLabel={[styles.buttonText, styles.buttonTextLink]}
          label={t("GetStartedLinkText")}
          onPress={() => {
            Linking.openURL(t("GetStartedURL"));
          }}
        />
      </View>
    </View>
  );
}

const getStartedStyles = (context) => StyleSheet.create({
  getStartedNavButton: {
    alignSelf: 'flex-start',
    alignSelf: 'center',
    margin: context.largeSpacing,
    padding: context.mediumSpacing,
    backgroundColor: context.mainColor,
    borderRadius: 10,
  },
  getStartedText: {
    fontSize: context.fontSize,
    fontFamily: context.fontFamily,
    textAlign: "center",
  },
  textFirstTimeBold: {
    fontSize: context.fontSize,
    marginTop: context.mediumSpacing,
    fontFamily: context.fontFamily,
    textAlign: "center",
    fontWeight: "bold",
  },
  linkView: {
    margin: context.mediumSpacing,
    alignContent: "center",
    alignItems: "center",
  },
});
