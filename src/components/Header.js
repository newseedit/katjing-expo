import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableHighlight,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Modal } from "react-native";
import { Home } from "../Layout/screens/home/Home";
import { TouchableOpacity } from "react-native-gesture-handler";
import i18n from "../services/i18n";

export function Header(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { t } = useTranslation();


  return (
    <View style= {styles({ checkDimension: checkDimension }).headerContainer}> 
      <View style= {styles({ checkDimension: checkDimension }).headerTextContainer}>
        <Text style={styles({ checkDimension: checkDimension }).headertext1}>{t("appNamePart1")}</Text>
        <Text style={styles({ checkDimension: checkDimension }).headertext2}>{t("appNamePart2")}</Text>
        <Text style={styles({ checkDimension: checkDimension }).headerInfoText}>{t("appInfo")}</Text>
      </View>    
      <TouchableHighlight
        onPress={() => {
          props.setShowModal(true);
        }}
      >
        <Image
          style={styles({ checkDimension: checkDimension }).icon}
          source={require("../assets/newseedLogo.png")}
        />
      </TouchableHighlight>
      <Modal
        animationType="slide"
        visible={props.showModal}
        onBackdropPress={() => {
          console.log("close home from header");
          props.setShowModal(false);
        }
        }
        supportedOrientations={["portrait", "landscape"]}
        transparent={false}
      >
        <TouchableOpacity
          onPressOut={() => {
            console.log("close home from header");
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

const styles =  ({checkDimension}) => StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    lexWrap: "wrap",
    justifyContent: "space-between",
    backgroundColor: "#457F24",
    zIndex:3,
  },
  headerTextContainer: {
    flexDirection:'row',
  },
  headertext1: {
    fontSize: 45,
    paddingLeft: 10,
    paddingTop: checkDimension? 30 : 10,
    
    paddingBottom: 5,
    color: "white",
    fontFamily: "Helvetica",
    fontWeight:"bold"
  },
  headertext2: {
    fontSize: 28,
    paddingLeft: 0,
    paddingTop: checkDimension? 45 : 28,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Helvetica",
    fontWeight:"bold"
  },
  headerInfoText: {
    fontSize: 15,
    paddingLeft: 20,
    paddingTop: checkDimension? 56 : 40,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Avenir",
  },
  icon: {
    width: 45,
    height: 45,
    marginRight: 10,
    marginTop: checkDimension? 30: 15,
    marginBottom: 10,
    marginLeft: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius:20,
  },
  iconflags: {
    width: 45,
    height: 30,
    marginRight: 10,
    marginTop: checkDimension? 45: 30,
    marginBottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius:10,
  },
});
