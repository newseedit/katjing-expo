import { StyleSheet, View, TouchableOpacity, Text, TouchableHighlight, Button, Platform } from "react-native";
import { AppInfoView } from "./AppInfoView";
import { CompanyInfoView } from "./CompanyInfoView";
import { GetStartedView } from "./GetStartedView";
import { UpgradeView } from "./UpgradeView";
import { ScrollView } from "react-native-gesture-handler";
import { useTranslation } from "react-i18next";

export function Home(props) {
  const { t } = useTranslation();

  return (
    <ScrollView
      style={styles.container}>
      <>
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
      </>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    backgroundColor: "white",
    position: "absolute",

  },
  infoAppContainer: {
    flex: 2,
    padding: 10,
    paddingTop: 10,
    margin: 1,
    borderRadius: 15,
    marginBottom: 10,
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
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
  },
  closeHomeViewIcon: {
    alignSelf: "flex-center",
    width: 75,
    height: 75,
    display: "flex",
    position: "absolute",
    top: 60,
    right: 5,
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  closeHomeBtnView: {
    alignSelf: "center",
    width: 110,
    borderColor: "darkgrey",
    marginTop: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
  },
  closeHomeBtnText: {
    textAlign: "center",
    color: "#457F24",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Avenir",
  }
});
