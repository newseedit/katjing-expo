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

export function CompanyInfoView() {
  const { t } = useTranslation();
  return (
    <View style={styles.infoCompanyContainer}>
      {/* Add the newseed logo here*/}
      <Image 
        source={require("../../../../assets/newseedLogo.png")}
        style={{ width: "207", height: "95", alignSelf: "center", marginRight: 30 }}
      />
      <Text style={styles.text}>{t("companyText")}</Text>
      <View style={styles.linkView}>
        <TouchableOpacity
          style={styles.linkViewInner} 
          onPress={() => {
            Linking.openURL(t("companyLink"));
          }}
        >
          <View
            style={styles.linkInnerTextView} 
          >
            <Entypo name="export" size={20} color="black" />
            <Text
              style={styles.linkText} 
            >
              {t("companyLink")}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  infoAppContainer: {
    flex: 1,
    padding: 15,
    borderRadius: 15,
  },
  infoCompanyContainer: {
   flex: 1,
    padding: 40,
    paddingTop: 10,
    margin: 1,
    borderRadius: 15,
  },
  header: {
    fontSize: 24,
    color: "#457F24",
    marginTop: 15,
    fontFamily: "Avenir",
  },
  text: {
    fontSize: 18,
    marginTop: 18,
    fontFamily: "Avenir",
  },
  linkView: {
    alignContent: "center",
    alignItems: "center",
    marginTop: 20,
    paddingTop: 10
  },
  linkViewInner: {
    height: "auto",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,

  },
  linkInnerTextView: {
    display: "flex",
    flexDirection: "row",
    marginRight: 10,
  
  },
  linkText: {
    color: "black",
    fontSize: 18,
    textAlign: "center",
    paddingLeft: 10,
  },
});
