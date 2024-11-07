import {
  Linking,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Entypo } from "@expo/vector-icons";

export function AppInfoView() {
  const { t } = useTranslation();

  return (
    <View style={styles.infoAppContainer}>
      <Text style={styles.topheader}>{t("aboutHeaderText")}</Text>
      <Text style={styles.topHeadertext}>{t("aboutText")}</Text>
      <View>
        <Text style={styles.header}>{t("settingsHeader")}</Text>
        <View style={styles.settingsTextView}>
          <View style={styles.InfoView}>
            <Text style={styles.text}>{t("settingsText1")}</Text>
            <Text style={styles.text}>{t("settingsText2")}</Text>
            <Text style={styles.text}>{t("settingsText3")}</Text>
          </View>
          <Image
            source={require("../../../../src/assets/settingView.png")}
            style={styles.imageStyleSettings}
          />
        </View>
        <Text style={styles.text}>{t("settingsText4")}</Text>
        <Text style={styles.text}>{t("settingsText5")}</Text>
        <Text style={styles.text}>{t("settingsText6")}</Text>
      </View>
      <Text style={styles.header}>{t("paymentHeader")}</Text>
      <View style={styles.paymentView}>
        <View style={styles.InfoView}>
          <Text style={styles.text}>{t("paymentText1")}</Text>
          <Text style={styles.text}>{t("paymentText2")}</Text>
          <Text style={styles.text}>{t("paymentText3")}</Text>
          <Text style={styles.text}>{t("paymentText4")}</Text>
          <View style={styles.linkView}>
            <TouchableOpacity
              style={styles.linkViewInner}
              onPress={() => {
                Linking.openURL(t("appLink"));
              }}
            >
              <View style={styles.linkTextView}>
                <Entypo name="export" size={20} color="black" />
                <Text style={styles.linkText}>{t("appLink")}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "column" }}>
          <Image
            source={require("../../../../src/assets/paymentView1.png")}
            style={styles.imageStylePayment}
          />
          <Image
            source={require("../../../../src/assets/paymentView2.png")}
            style={styles.imageStylePayment}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  infoAppContainer: {
    flex: 3,
    padding: 30,
    paddingTop: 10,
    margin: 10,
    borderRadius: 15,
  },
  topheader: {
    fontSize: 28,
    color: "#457F24",
    marginTop: 15,
    fontFamily: "Avenir",
  },
  topHeadertext: {
    fontSize: 20,
    marginTop: 5,
    marginBottom: 15,
    fontFamily: "Avenir",
  },
  header: {
    fontSize: 24,
    color: "#457F24",
    marginTop: 15,
    fontFamily: "Avenir",
  },
  settingsTextView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text: {
    fontSize: 18,
    marginBottom: 18,
    fontFamily: "Avenir",
  },
  imageStyleSettings: {
    width: 390,
    height: 285,
    borderWidth: 2,
    borderColor: "#E3E3E3",
    display: "flex",
  },
  paymentView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  imageStylePayment: {
    width: 390,
    height: 285,
    borderWidth: 2,
    borderColor: "#E3E3E3",
    display: "flex",
  },
  InfoView: {
    flex: 1,
    marginRight: 25,
  },
  linkView: {
    alignSelf: "flex-end",
    paddingTop: 10,
  },
  linkViewInner: {
    height: "auto",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
  },
  linkTextView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
  },
  linkText: {
    color: "black",
    fontSize: 18,
    textAlign: "center",
    paddingLeft: 10,
  },
});
