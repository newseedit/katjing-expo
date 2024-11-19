import { StyleSheet, View, TouchableOpacity, Text } from "react-native";
import { AppInfoView } from "./AppInfoView";
import { CompanyInfoView } from "./CompanyInfoView";
import { Pressable, ScrollView } from "react-native-gesture-handler";
import { useTranslation } from "react-i18next";
import { AntDesign } from '@expo/vector-icons';
import { Pre } from "@expo/html-elements";

export function Home(props) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.partsContainer}>
        <Pressable
            style={styles.closeHomeViewIcon}
            onPress={() => {
              props.setShowModal(false);
            }}
          >
            <AntDesign
              name="close" 
              size={24} 
              color="#457F24" />
          </Pressable>
          <AppInfoView></AppInfoView>
          <CompanyInfoView></CompanyInfoView>
          <Pressable
            style={styles.closeHomeBtnView} 
            onPress={() => {
              props.setShowModal(false);
            }}
          >
            <Text
              style={styles.closeHomeBtnText}
            >
              {t("closeHomebtn")}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "white",
    position: "relative",
  },
  partsContainer: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "white",
    padding: 20,
    marginBottom: 100,
  },
  closeHomeViewIcon: {
    alignSelf: "flex-end",
    width: 75,
    height: 75,
    display:"flex",
    position:"absolute",
    top: 60,
    right: 5,
    zIndex:2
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
