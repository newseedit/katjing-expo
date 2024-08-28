import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableHighlight,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Modal } from "react-native";
import { Home } from "../Layout/screens/home/Home";
import { TouchableOpacity } from "react-native-gesture-handler";

export function Header(props) {
  const { t } = useTranslation();
  return (
    <View style= {styles.headerContainer}> 
      <View style= {styles.headerTextContainer}>
        <Text style={styles.headertext1}>{t("appNamePart1")}</Text>
        <Text style={styles.headertext2}>{t("appNamePart2")}</Text>
        <Text style={styles.headerInfoText}>{t("appInfo")}</Text>
      </View>
      <TouchableHighlight
        onPress={() => {
          props.setShowModal(true);
        }}
      >
        <Image
          style={styles.icon}
          source={require("../assets/newseedLogo.png")}
        />
      </TouchableHighlight>
      <Modal
        animationType="slide"
        visible={props.showModal}
        onRequestClose={() => {
          props.setShowModal(false);
        }}
        transparent={true}
      >
        <TouchableOpacity
          onPressOut={() => {
            props.setShowModal(false);
          }}
        >
          <View>
            <Home setShowModal={props.setShowModal} />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    lexWrap: "wrap",
    justifyContent: "space-between",
    backgroundColor: "#457F24",
    zIndex:3
  },
  headerTextContainer: {
    flexDirection:'row'
  },
  headertext1: {
    fontSize: 45,
    paddingLeft: 10,
    paddingTop: 30,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Helvetica",
    fontWeight:"bold"
  },
  headertext2: {
    fontSize: 28,
    paddingLeft: 0,
    paddingTop: 45,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Helvetica",
    fontWeight:"bold"
  },
  headerInfoText: {
    fontSize: 15,
    paddingLeft: 20,
    paddingTop: 56,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Avenir",
  },
  icon: {
    width: 45,
    height: 45,
    marginRight: 10,
    marginTop: 30,
    marginBottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius:20,
  },
});
