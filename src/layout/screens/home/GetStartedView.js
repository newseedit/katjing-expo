import {
  Linking,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Entypo } from "@expo/vector-icons";
import {
  useContext
} from "react";
import { SettingsContext } from "../../../context/SettingsContext";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";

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
            <TouchableOpacity
                onPress={() => {
                    props.navigation.navigate("Settings");
                }}
                style={styles.getStartedNavButton}
            >
                <Text style={{ color: "white", fontSize: 16 }}>{t("settingsHeader")}</Text>
            </TouchableOpacity>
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
        <TouchableOpacity
          style={styles.linkViewInner} 
          onPress={() => {
            Linking.openURL(t("GetStartedURL"));
          }}
        >
          <View style={styles.linkTextView}>
            <Entypo name="export" size={20} color="black" />
            <Text style={styles.linkText}>{t("GetStartedLinkText")}</Text>
          </View>
        </TouchableOpacity>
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
