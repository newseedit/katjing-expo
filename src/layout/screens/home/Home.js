import {
  StyleSheet,
  View,
  Text,
  Platform,
  SafeAreaView
} from "react-native";
import { AppInfoView } from "./AppInfoView";
import { CompanyInfoView } from "./CompanyInfoView";
import { GetStartedView } from "./GetStartedView";
import { UpgradeView } from "./UpgradeView";
import { ScrollView } from "react-native-gesture-handler";
import { useTranslation } from "react-i18next";
import { KATJING_VERSION, KATJING_COPYRIGHT_DATE } from "../../../../AppConstants";

export function Home(props) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}>
        <View style={styles.infoAppContainer}>
          <Text style={styles.topheader}>{t("aboutHeaderText")}</Text>
          <Text style={styles.topHeadertext}>{t("aboutText")}</Text>
          <UpgradeView navigation={props.navigation}></UpgradeView>
          <GetStartedView navigation={props.navigation}></GetStartedView>
          <View style={styles.partsContainer}>
            <AppInfoView></AppInfoView>
            <CompanyInfoView></CompanyInfoView>
          </View>
        </View>
      </ScrollView>
      <SafeAreaView style={styles.footer}>
        <Text style={styles.finePrint}>{
          t("aboutFinePrint", {
            version: KATJING_VERSION,
            date: KATJING_COPYRIGHT_DATE
          })}
        </Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  footer: {
    backgroundColor: "lightgrey",
    padding: 0,
    alignItems: "center",
  },
  finePrint: {
    marginTop: 10,
    color: "black",
    fontSize: 14,
    textAlign: "center",
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
  },
  infoAppContainer: {
    flex: 1,
    margin: 10,
  },
  topheader: {
    fontSize: 28,
    color: "#457F24",
    marginTop: 15,
    fontFamily: "Avenir",
    textAlign: "center",
  },
  topHeadertext: {
    fontSize: 20,
    marginTop: 5,
    marginBottom: 15,
    fontFamily: "Avenir",
    textAlign: "center",
  },
  partsContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  closeHomeBtnText: {
    textAlign: "center",
    color: "#457F24",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Avenir",
  }
});
