import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableHighlight,
  useWindowDimensions,
  Alert,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Modal, TouchableOpacity } from "react-native";
import { Home } from "../Layout/screens/home/Home";
import { FontAwesome5 } from '@expo/vector-icons';
import { useNavigation, DrawerActions, useRoute } from '@react-navigation/native';
import { useState, useContext } from 'react';
import { SwishContext } from "../Layout/screens/settings/swishContext";


import i18n from "../services/i18n";

export function Header(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const { isSwishSaved, hasTriedToNavigate, setHasTriedToNavigate,
    setSwishNumber, setSwishName, setMessage,
    swishName, swishNumber, message,
    setUseUnifiedButton,
    setHasInteractedSwishName,
    setHasInteractedMessage,
    setHasInteractedSwishNumber,
    setHasInteractedRadioButton,
    setSavedSwishNumber,
    setSavedSwishName,
    setSavedMessage,
    setSavedRadioOption,
    selectedOption, setSelectedOption,
    savedRadioOption,
    savedSwishNumber, savedSwishName, savedMessage,
  } = useContext(SwishContext);
  const route = useRoute();

  console.log("Header rendered with route name:", savedRadioOption, savedMessage, savedSwishName, savedSwishNumber);

  return (
    <View style={styles({ checkDimension }).headerContainer}>
      {/* Hamburger Icon */}
      <TouchableOpacity
        onPress={() => {
          if (route.name === "Settings" && !isSwishSaved && hasTriedToNavigate) {
            setHasTriedToNavigate(true);
            Alert.alert(
              t("swishNotSavedTitle"),
              t("swishNotSavedMessage"),
              [
                {
                  text: t("swishNotSavedContinueButton"),
                  onPress: () => {
                    navigation.dispatch(DrawerActions.toggleDrawer()),
                    setHasTriedToNavigate(false);
                    setHasInteractedMessage(false);
                    setHasInteractedSwishName(false);
                    setHasInteractedSwishNumber(false);
                    setUseUnifiedButton(false);
                    setHasInteractedRadioButton(false);
                    setSavedSwishNumber(swishNumber);
                    setSavedSwishName(swishName);
                    setSavedMessage(message);
                    setSelectedOption(savedRadioOption);
                    setMessage(savedMessage);
                    setSwishName(savedSwishName);
                    setSwishNumber(savedSwishNumber);
               
                  }
                },
                {
                  text: t("swishNotSavedCancelButton"),
                  style: "cancel",
                  onPress: () => navigation.navigate("Settings"),
                },
              ]
            );
          } else {
            navigation.dispatch(DrawerActions.toggleDrawer());
          }
        }}
        style={{ marginLeft: 20, marginTop: 30 }}
      >
        <FontAwesome5 name="bars" size={30} color="white" />
      </TouchableOpacity>

      {/* Text Info */}
      <View style={styles({ checkDimension }).headerTextContainer}>
        <Text style={styles({ checkDimension }).headertext1}>
          {t("appNamePart1")}
        </Text>
        <Text style={styles({ checkDimension }).headertext2}>
          {t("appNamePart2")}
        </Text>
        <Text style={styles({ checkDimension }).headerInfoText}>
          {t("appInfo")}
        </Text>
      </View>

    </View>

  );
}

const styles = ({ checkDimension }) => StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    backgroundColor: "#457F24",
    paddingVertical: 0,
    height: 65,
    justifyContent: 'space-between',

  },
  headerTextContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    marginRight: "10%",
  },
  headertext1: {
    fontSize: 28,
    paddingLeft: "10%",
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
  icon: {
    width: 45,
    height: 45,
    marginRight: 10,
    marginTop: checkDimension ? 30 : 15,
    marginBottom: 10,
    marginLeft: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
  },
  iconFlags: {
    width: 45,
    height: 30,
    marginRight: 10,
    marginTop: checkDimension ? 2 : 30,
    marginBottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
  },
});
