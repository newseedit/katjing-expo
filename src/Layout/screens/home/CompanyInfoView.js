import {
  Linking,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Entypo } from "@expo/vector-icons";

export function CompanyInfoView() {
  const { t } = useTranslation();
  return (
    <View style={styles.infoCompanyContainer}>
      <Text style={styles.header}>{t("companyHeaderText")} {t("companyHeaderTextPart2")}</Text>
      <Text style={styles.text}>{t("companyText1")}</Text>
      <Text style={styles.text}>{t("companyText2")}</Text>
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
  infoCompanyContainer: {
    flex: 1,
    padding: 30,
    paddingTop: 10,
    margin: 10,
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
    alignSelf: "flex-end", 
    paddingTop: 10
  },
  linkViewInner: {
    height: "auto",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
  },
  linkInnerTextView: {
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
