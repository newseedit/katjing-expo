import {
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "react-i18next";
import { TouchableOpacity } from "react-native";
import { FontAwesome5 } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';


export function Header(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { t } = useTranslation();
  const navigation = useNavigation();

  return (
    <View style={styles.headerContainer}>
      {/* Hamburger Icon */}
      <TouchableOpacity
        onPress={() => {
          navigation.dispatch(DrawerActions.toggleDrawer());
        }}
        style={{ marginLeft: 20, marginTop: 30 }}
      >
        <FontAwesome5 name="bars" size={30} color="white" />
      </TouchableOpacity>

      {/* Text Info */}
      <View style={styles.headerTextContainer}>
        <Text style={styles.headertext1}>
          {t("appNamePart1")}
        </Text>
        <Text style={styles.headertext2}>
          {t("appNamePart2")}
        </Text>
        <Text style={styles.headerInfoText}>
          {t("appInfo")}
        </Text>
      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    backgroundColor: "#457F24",
    paddingVertical: 0,
    justifyContent: 'space-between',

  },
  headerTextContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
  },
  headertext1: {
    fontSize: 28,
    paddingTop: 30,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Helvetica",
    fontWeight: "bold"
  },
  headertext2: {
    fontSize: 18,
    paddingLeft: 0,
    paddingTop: 40,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Helvetica",
    fontWeight: "bold"
  },
  headerInfoText: {
    fontSize: 15,
    paddingLeft: 6,
    paddingTop: 40,
    paddingBottom: 5,
    color: "white",
    fontFamily: "Avenir",
  },
});
