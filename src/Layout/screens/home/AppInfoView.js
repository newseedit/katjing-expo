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
    
      <View>
         <Image 
        source={require("../../../../assets/appLogo.png")}
        style={{ width: "230", height: "60", alignSelf: "center",marginTop: 30, marginRight: 30}}
      />
        <View style={styles.settingsTextView}>
          <View style={styles.InfoView}>
            <Text style={styles.text}>{t("katjingText")}</Text>
          </View>
        </View> 
      </View>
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
  );
}

const styles = StyleSheet.create({
  infoAppContainer: {
    flex: 1,
    padding: 30,
    paddingTop: 10,
    margin: 1,
    borderRadius: 15,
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
    marginBottom: 0,
    marginTop: 0,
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
    marginTop: 30,
  },
  linkView: {
    alignContent: "center",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 15,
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
