<<<<<<< Updated upstream
import { View, Text, TouchableOpacity, TextInput, SafeAreaView, Linking } from "react-native";
import { useState, useCallback } from "react";
import { onPressAddSwish } from "../../../services/handleSwish";
=======
import { StyleSheet, View, Text, TouchableOpacity, TextInput, SafeAreaView, Linking, useWindowDimensions, TouchableHighlight, Image, Menu, MenuItem,Button} from "react-native";
import React, { useState, useCallback, useEffect } from "react";
import { onPressAddPayment } from "../../../services/handleSwish";
>>>>>>> Stashed changes
import { useTranslation } from "react-i18next";
import { filterEmojis } from "../../../services/filterEmojis";
import { GoogleSignInComponent } from "./GoogleSettingsView";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ToastKatjing } from "../../../services/Toast";
import { FontAwesome5 } from "@expo/vector-icons";
import { styles } from "./swishGoogleViewStyle";
<<<<<<< Updated upstream

export function SettingsView(props) {
  const { t } = useTranslation();
=======
import CustomRadioButton from '../../../components/CustomRadioButton';
import "../../../services/i18n";




export function SettingsView(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65; 
  const { t, i18n} = useTranslation();
  const [selectedOption, setSelectedOption] = useState("1");
>>>>>>> Stashed changes
  const [swishNumber, setSwishNumber] = useState("");
  const [swishName, setSwishName] = useState("");
  const [message, setMessage] = useState("");
  const [InputErrorSwishnumber, setInputErrorSwishnumber] = useState();
  const navigation = useNavigation();
<<<<<<< Updated upstream
=======
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  // Select payment method
  const options = [
    { id: 'Swish', label: 'Swish' },
    { id: 'MoPDk', label: 'Mobile Pay - Dk' },
    { id: 'MoPFi', label: 'Mobile Pay - Fi' },
  ];
>>>>>>> Stashed changes

  useFocusEffect(
    useCallback(() => {
      const getSwish = async () => {
        const swishData = JSON.parse(await AsyncStorage.getItem("Swish"));
        if (swishData) {
          setMessage(swishData.message);
          setSwishName(swishData.swishName);
          setSwishNumber(swishData.swishNumber);
        }
      };
      getSwish();
    }, [])
  );

  function validate() {
    const expPrice = /^[0-9]{1,}$/;

    if (expPrice.test(swishNumber.valueOf()) || swishNumber === "") {
      setInputErrorSwishnumber("");
      saveSwish();
    } else {
      setInputErrorSwishnumber(t("inputMessageSwishNumber"));
    }
  }

  function saveSwish() {
    onPressAddSwish(
      swishNumber,
      swishName,
      filterEmojis(message),
      t("savedSwish"),
      t("errorSaved")
    );
    // clearSwishInput();
  }

  function clearSwishInput() {
    setSwishNumber(""), setMessage("");
  }

  /*Devcode:
    <Button 
      title='Delete local storage'
      onPress={() => {
        AsyncStorage.clear();
      }}
    />
      <Button
        title='Delete Child Lock'
        color='red'
        onPress={()=> {
        AsyncStorage.removeItem('childLock')
      }}
    />*/

  return (
    <View style={styles.settingsContainer}>
      <View style={styles.swishHeaderContainer}>
        <Text style={styles.header}>{t("addSwishTextHeader")}</Text>
      </View>
      <SafeAreaView>
        <View style={styles.swishInnerContainer}>
          <View
            style={styles.swishNumberNameView}
          >
            <View style={{flex:1}}>
              <Text style={styles.text}>{t("addSwishText1")}</Text>
              <TextInput
                style={styles.textInput}
                value={swishNumber}
                placeholder={t("addSwishTextPlaceholder1")}
                keyboardType="numeric"
                onChangeText={setSwishNumber}
              ></TextInput>
            </View>
            <View style={{width:20}}>
            </View>
            <View style={{flex:1}}>
              <Text style={styles.text}>{t("swishNameText")}</Text>
              <TextInput
                style={styles.textInput}
                value={swishName}
                placeholder={t("swishNameTextPlaceholder")}
                onChangeText={setSwishName}
              ></TextInput>
            </View>
          </View>
          <Text>{InputErrorSwishnumber}</Text>
          <Text style={styles.text}>{t("addSwishTextMessage")}</Text>
          <TextInput
            style={styles.textInputMessage}
            value={message}
            placeholder={t("addSwishTextMessagePlaceholder")}
            onChangeText={setMessage}
          ></TextInput>
          <TouchableOpacity
            style={styles.addSwishBtn}
            onPress={() => {
              validate();
            }}
          >
            <Text style={styles.addSwishBtnText}>
              {t("addSwishButtonText")}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Google settings */}
        <View>
          <View
            style={ styles.googleHeaderView }>
            <View
              style={ styles.googleHeaderTextView}>
              <Text style={styles.header}>{t("settingHeaderGoogleInfo")}</Text>
          </View>
          </View>
          <GoogleSignInComponent />
        </View>
  
        {/* Child lock */}
        <View>
          <View style={styles.headerView}>
            <Text style={styles.header}>{t("settingHeaderLockInfo")}</Text>
          </View>
          <View
            style={[styles.childBtnview,{flexDirection: props.childLockData ? 'row' : null,}]}
          >
            {props.childLockData ? (
              <TouchableOpacity
                style={styles.lockBtn}
                onPress={() => {
                  props.setChildLockData({
                    status: "changePassword",
                    password: props.childLockData.password,
                  });
                  props.setChildLock(true);
                }}
              >
                <Text style={styles.lockBtnText}>
                  {t("childlockChangeBtnText")}
                </Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              style={styles.lockBtnRight}
              onPress={() => {
                if (!props.childLockData) {
                  props.setChildLock(true);
                } else if (props.childLockData?.status === "active") {
                  AsyncStorage.removeItem("childLock");
                  props.setChildLockData(null);
                  ToastKatjing("Barnlås inaktiverat");
                } else if (props.childLockData?.status === "inactive") {
                  AsyncStorage.setItem(
                    "childLock",
                    JSON.stringify({
                      status: "active",
                      password: props.childLockData.password,
                    })
                  );
                  navigation.navigate("Kassa");
                  ToastKatjing("Barnlås aktiverat");
                  // props.setChildLock(true)
                }
              }}
            >
              <Text style={styles.lockBtnText}>
                {props.childLockData?.status === "active"
                  ? t("activeChildLockDeactivateBtn")
                  : t("childLockBtn")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
<<<<<<< Updated upstream
=======
        {/* Language settings */}
        <Text style={styles({ checkDimension: checkDimension }).header}>{t("ChangeLanguageHeader")}</Text>
        <View style = {{flexDirection: "row"}}>
        <TouchableOpacity
          style={styles({ checkDimension: checkDimension }).languageBtn}
          onPress={() => {
            console.log("Svenska");
            i18n.changeLanguage("sv");

          }}

        >
          <Image
            style={styles({ checkDimension: checkDimension }).iconflags}
            source={require("../../../assets/swedish.png")}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles({ checkDimension: checkDimension }).languageBtn}
          onPress={() => {
            changeLanguage("en");
          }}
        >
        <Image
            style={styles({ checkDimension: checkDimension }).iconflags}
            source={require("../../../assets/english.png")}
          />
        </TouchableOpacity>
       
        <TouchableOpacity
          style={styles({ checkDimension: checkDimension }).languageBtn}
          onPress={() => {
            changeLanguage("dk");
          }}
        >
          <Image
            style={styles({ checkDimension: checkDimension }).iconflags}
            source={require("../../../assets/danish.png")}
          />
        </TouchableOpacity>
      <TouchableOpacity
          onPress={() => {
            changeLanguage("fi");
          }}
        >
          <Image
            style={styles({ checkDimension: checkDimension }).iconflags}
            source={require("../../../assets/suomi.png")}
          />
        </TouchableOpacity>

        </View>
>>>>>>> Stashed changes
      </SafeAreaView>
    </View>
  );
}

