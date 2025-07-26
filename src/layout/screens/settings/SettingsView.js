import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Linking,
  useWindowDimensions,
  TouchableHighlight,
  Image,
  Alert,

} from "react-native";
import React, { useState, useCallback, useContext, useEffect } from "react";
import { onPressAddPayment } from "../../../services/handleSwish";
import { onPressDeleteSwish } from "../../../services/handleSwish";
import { useTranslation } from "react-i18next";
import { filterEmojis } from "../../../services/filterEmojis";
import { GoogleSignInComponent } from "./GoogleSettingsView";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ToastKatjing } from "../../../services/Toast";
import { FontAwesome5 } from "@expo/vector-icons";
import { styles } from "./swishGoogleViewStyle";
import CustomRadioButton from "../../../components/CustomRadioButton";
import CustomCheckboxButton from "../../../components/CustomCheckboxButton";
import i18n from "../../../services/i18n";
import { SwishContext } from "./swishContext";
import { SettingsContext } from "../../../context/SettingsContext";




export function SettingsView(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { t } = useTranslation();

  const [InputErrorSwishnumber, setInputErrorSwishnumber] = useState();
  const navigation = useNavigation();
  const { isSwishSaved, setIsSwishSaved, hasTriedToNavigate, setHasTriedToNavigate,
    recipientNumber, setSwishNumber, recipientName, setSwishName, message, setMessage,
    hasInteractedSwishNumber, setHasInteractedSwishNumber,
    hasInteractedSwishName, setHasInteractedSwishName,
    hasInteractedMessage, setHasInteractedMessage,
    hasInteractedRadioButton, setHasInteractedRadioButton
    , useUnifiedButton, setUseUnifiedButton,
    savedSwishNumber, setSavedSwishNumber,
    savedSwishName, setSavedSwishName,
    savedMessage, setSavedMessage,
    savedRadioOption, setSavedRadioOption,
    selectedOption, setSelectedOption
  } = useContext(SwishContext);
  const { helloWorld, roundUp, setLanguage, setRoundUp, saveSettings } = useContext(SettingsContext);





  // Select payment method
  const paymentOptions = [
    { id: "Swish", label: "Swish" },
    { id: "MoPDK", label: "Mobile Pay - DK" },
    { id: "MoPFI", label: "Mobile Pay - FI" },
  ];

  useFocusEffect(
    useCallback(() => {
      const getSwish = async () => {
        const swishDataRaw = await AsyncStorage.getItem("Swish");
        console.log("Swish Data Raw:", swishDataRaw);
        const swishData = swishDataRaw ? JSON.parse(swishDataRaw) : null;

        if (swishData) {
          setSwishNumber(swishData.recipientNumber);
          setSwishName(swishData.recipientName);
          setMessage(swishData.message);
          setIsSwishSaved(true);
          setUseUnifiedButton(true);
          setSavedSwishNumber(swishData.recipientNumber);
          setSavedSwishName(swishData.recipientName);
          setSavedMessage(swishData.message);
          setSelectedOption(swishData.selectedOption);
          setSavedRadioOption(swishData.selectedOption);
        }

        const unifiedButtonState = await AsyncStorage.getItem("useUnifiedButton");
        if (unifiedButtonState !== null) {
          setUseUnifiedButton(JSON.parse(unifiedButtonState));
        }
      };
      getSwish();
    }, [])
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      saveSettings();
    });
    return unsubscribe;
  }, [navigation]);



  function validatePaymentInfo() {
    setHasTriedToNavigate(true);
    const expPrice = /^[0-9]*$/;
    if (!selectedOption) {
      setHasInteractedRadioButton(true);
      isValid = false;
    }

    if (expPrice.test(recipientNumber.valueOf())) {
      setInputErrorSwishnumber("");
      savePaymentMethod();
      setUseUnifiedButton(true);
      AsyncStorage.setItem("useUnifiedButton", JSON.stringify(true));
    } else {
      setInputErrorSwishnumber(t("inputMessageSwishNumber"));
      setHasInteractedSwishNumber(true);
    }
  }

  function savePaymentMethod() {
    setIsSwishSaved(true);
    setHasTriedToNavigate(false);
    onPressAddPayment(
      selectedOption,
      recipientNumber,
      recipientName,
      filterEmojis(message),
      t("savedSwish"),
      t("errorSaved")
    );
    setHasInteractedMessage(false);
    setHasInteractedSwishName(false);
    setHasInteractedSwishNumber(false);
    setHasInteractedRadioButton(false);
    setSavedSwishNumber(recipientNumber);
    setSavedSwishName(recipientName);
    setSavedMessage(message);
    setSavedRadioOption(selectedOption);
  }

  function clearSwishInput() {

    // SHOW ALERT
    Alert.alert(
      t("removeSwishAlertTitle"),
      t("removeSwishAlertMessage"),
      [
        {
          text: t("removeSwishAlertCancel"),
          style: "cancel",
        },
        {
          text: t("removeSwishAlertConfirm"),
          onPress: () => {
            // User confirmed, clear the input
            setIsSwishSaved(false);
            setHasTriedToNavigate(false);
            onPressDeleteSwish(t("swishRemove"));
            setSwishNumber("");
            setSwishName("");
            setMessage("");
            setSavedSwishNumber("");
            setSavedSwishName("");
            setSavedMessage("");
            setUseUnifiedButton(false);
            AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
            setHasInteractedMessage(false);
            setHasInteractedSwishName(false);
            setHasInteractedSwishNumber(false);
            setHasInteractedRadioButton(false);
            setSelectedOption("Swish");
            setSavedRadioOption("Swish");
          }
        }
      ]
    );
  }

  function updateRoundUpActive() {
    console.log("Updating roundUp to:", !roundUp);
    setRoundUp(!roundUp);
    saveSettings(true);
    ToastKatjing(t("settingHeaderRoundUpInfo"));
  }

  async function updateLanguage(language) {
    console.log("Updating language to:", language);
    setLanguage(language);
    saveSettings(true);
    i18n.changeLanguage(language);
    ToastKatjing(t("languageChanged", { language: t(`language.${language}`) }));
  }


  return (

    <View style={styles({ checkDimension: checkDimension }).settingsContainer}>
      <View
        style={styles({ checkDimension: checkDimension }).swishHeaderContainer}
      >
        <Text style={styles({ checkDimension: checkDimension }).header}>
          {t("addPaymentInformationTextHeader")}
        </Text>
      </View>
      <SafeAreaView>
        <View>
          <Text style={styles({ checkDimension: checkDimension }).text}>
            {t("PaymentAlternativeText")}
          </Text>
          <View style={[
            styles({ checkDimension }).container,

          ]}>
            {paymentOptions.map((option) => (
              <CustomRadioButton
                key={option.id}
                label={option.label}
                selected={selectedOption === option.id}
                onPress={() => {
                  if (savedRadioOption === option.id) {
                    setHasInteractedRadioButton(false);
                    setHasTriedToNavigate(false);
                    setSelectedOption(savedRadioOption);
                  } else {
                    setSelectedOption(option.id);
                    setUseUnifiedButton(false);
                    setIsSwishSaved(false);
                    setHasInteractedRadioButton(true);
                    setHasTriedToNavigate(true);
                    AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
                  }
                }}
                showRedDotted={
                  hasTriedToNavigate &&
                  hasInteractedRadioButton &&
                  selectedOption !== savedRadioOption &&
                  selectedOption === option.id // ✅ only the active one shows the dot
                }
              />
            ))}
          </View>

        </View>
        <View
          style={styles({ checkDimension: checkDimension }).swishInnerContainer}
        >
          <View
            style={
              styles({ checkDimension: checkDimension }).recipientNumberNameView
            }
          >
            <View style={{ flex: 1 }}>
              <Text style={styles({ checkDimension: checkDimension }).text}>
                {t("addSwishText1")}
              </Text>
              <TextInput
                style={[
                  styles({ checkDimension }).textInput,
                  (!isSwishSaved && hasInteractedSwishNumber) && styles({ checkDimension }).errorInput,
                ]}
                value={recipientNumber}
                placeholder={t("addSwishTextPlaceholder1")}
                keyboardType="numeric"
                onChangeText={(text) => {
                  const filteredTextNumber = text.replace(/[^0-9]/g, "");
                  setSwishNumber(filteredTextNumber);

                  const isSameAsSaved = filteredTextNumber === savedSwishNumber;

                  if (isSameAsSaved) {
                    // Reverted to saved value — consider valid
                    setHasInteractedSwishNumber(false);
                    setHasTriedToNavigate(false);
                  } else {
                    // Modified from saved — show error
                    setHasInteractedSwishNumber(true);
                    setUseUnifiedButton(false);
                    setIsSwishSaved(false);
                    setHasTriedToNavigate(true);
                  }

                  AsyncStorage.setItem("useUnifiedButton", JSON.stringify(!isSameAsSaved));
                }}
              />
            </View>
            <View style={{ width: 20 }}></View>
            <View style={{ flex: 1 }}>
              <Text style={styles({ checkDimension: checkDimension }).text}>
                {t("recipientNameText")}
              </Text>
              <TextInput
                style={[
                  styles({ checkDimension }).textInput,
                  (!isSwishSaved && hasInteractedSwishName) && styles({ checkDimension }).errorInput,
                ]}
                value={recipientName}
                placeholder={t("recipientNameTextPlaceholder")}
                onChangeText={(text) => {
                  const filteredTextName = text.replace(/[^a-zA-Z0-9\s]/g, "");

                  setSwishName(text);

                  const isSameAsSaved = text === savedSwishName;

                  if (text.length === 0) {
                    // Empty input resets validation
                    setHasInteractedSwishName(false);
                    setHasTriedToNavigate(false);
                  } else if (isSameAsSaved) {
                    // Reverted to saved value — consider valid
                    setHasInteractedSwishName(false);
                    setHasTriedToNavigate(false);
                  } else {
                    // Modified from saved — show error
                    setHasInteractedSwishName(true);
                    setUseUnifiedButton(false);
                    setIsSwishSaved(false);
                    setHasTriedToNavigate(true);
                  }
                  AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
                }}
              />
            </View>
          </View>
          {InputErrorSwishnumber && (
            <Text style={styles({ checkDimension }).errorText}>
              {InputErrorSwishnumber}
            </Text>
          )}
          <Text style={styles({ checkDimension: checkDimension }).text}>
            {t("addSwishTextMessage")}
          </Text>
          <TextInput
            style={[
              styles({ checkDimension }).textInputMessage,
              (!isSwishSaved && hasInteractedMessage) && styles({ checkDimension }).errorInput
            ]}
            value={message}
            placeholder={t("addSwishTextMessagePlaceholder")}
            onChangeText={(text) => {


              setMessage(text);  // FIXED: was mistakenly calling setSwishNumber!

              const isSameAsSaved = text === savedMessage;

              if (text.length === 0) {
                // Empty input resets validation
                setHasInteractedMessage(false);
                setHasTriedToNavigate(false);
              } else if (isSameAsSaved) {
                // Reverted to saved value — consider valid
                setHasInteractedMessage(false);
                setHasTriedToNavigate(false);
              } else {
                // Modified from saved — show error
                setHasInteractedMessage(true);
                setUseUnifiedButton(false);
                setIsSwishSaved(false);
                setHasTriedToNavigate(true);
              }

              AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
            }}
          />
        </View>
        <View
          style={styles({ checkDimension: checkDimension }).swishBtnView}>
          <TouchableOpacity
            style={styles({ checkDimension: checkDimension }).addSwishBtn}
            onPress={() => {
              clearSwishInput();

            }}
          >
            <Text
              style={styles({ checkDimension: checkDimension }).addSwishBtnText}
            >
              {t("removeSwishButtonText")}
            </Text>
          </TouchableOpacity>
          {useUnifiedButton ? (
            <TouchableOpacity style={styles({ checkDimension }).addSwishBtn} onPress={validatePaymentInfo}>
              <Text style={styles({ checkDimension }).addSwishBtnText}>{t("addSwishButtonText")}</Text>
            </TouchableOpacity>
          ) : (
            (hasInteractedSwishNumber || hasInteractedSwishName || hasInteractedMessage || hasInteractedRadioButton) ? (
              <TouchableOpacity style={styles({ checkDimension }).selectSwishBtn} onPress={validatePaymentInfo}>
                <Text style={styles({ checkDimension }).selectSwishBtnText}>{t("addSwishButtonText")}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles({ checkDimension }).addSwishBtn} onPress={validatePaymentInfo}>
                <Text style={styles({ checkDimension }).addSwishBtnText}>{t("addSwishButtonText")}</Text>
              </TouchableOpacity>
            )
          )}
        </View>
        {/* Round up */}
        <View style={styles({ checkDimension: checkDimension }).headerView}>
          <Text style={styles({ checkDimension: checkDimension }).header}>
            {t("settingHeaderRoundUpInfo")}
          </Text>
        </View>
        <Text style={styles({ checkDimension: checkDimension }).text}>
          {t("settingsRoundUpExplained", { tip: t("settingsRoundUpItem") })}
          {helloWorld}
        </Text>
        <View style={styles({ checkDimension: checkDimension }).swishBtnView}>
          <CustomCheckboxButton
            key={'roundUpActive'}
            label={t('settingsRoundUpLabel')}
            selected={roundUp}
            onPress={() => {
              updateRoundUpActive();
            }}
            showRedDotted={false}
          />
        </View>


        {/* Google settings */}
        {/* <View>
          <View
            style={styles.googleHeaderView}>
            <View
              style={styles.googleHeaderTextView}>
              <Text style={styles({ checkDimension: checkDimension }).header}>{t("settingHeaderGoogleInfo")}</Text>
            </View>
          </View>
          <GoogleSignInComponent />
        </View> */}
        {/* Child lock */}
        <View>
          <View style={styles({ checkDimension: checkDimension }).headerView}>
            <Text style={styles({ checkDimension: checkDimension }).header}>
              {t("settingHeaderLockInfo")}
            </Text>
          </View>
          <View
            style={[
              styles({ checkDimension: checkDimension }).childBtnview,
              { flexDirection: props.childLockData ? "row" : null },
            ]}
          >
            {props.childLockData ? (
              <TouchableOpacity
                style={styles({ checkDimension: checkDimension }).lockBtn}
                onPress={() => {
                  props.setChildLockData({
                    status: "changePassword",
                    password: props.childLockData.password,
                  });
                  props.setChildLock(true);
                }}
              >
                <Text
                  style={styles({ checkDimension: checkDimension }).lockBtnText}
                >
                  {t("childlockChangeBtnText")}
                </Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              style={styles({ checkDimension: checkDimension }).lockBtnRight}
              onPress={() => {
                if (!props.childLockData) {
                  props.setChildLock(true);
                } else if (props.childLockData?.status === "active") {
                  AsyncStorage.removeItem("childLock");
                  props.setChildLockData(null);
                  ToastKatjing(t("ChildLockDeactivated"));
                } else if (props.childLockData?.status === "inactive") {
                  AsyncStorage.setItem(
                    "childLock",
                    JSON.stringify({
                      status: "active",
                      password: props.childLockData.password,
                    })
                  );
                  navigation.navigate(t("navigationPayment"));
                  ToastKatjing(t("ChildLockActivated"));
                  // props.setChildLock(true)
                }
              }}
            >
              <Text
                style={styles({ checkDimension: checkDimension }).lockBtnText}
              >
                {props.childLockData?.status === "active"
                  ? t("activeChildLockDeactivateBtn")
                  : t("childLockBtn")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Language settings */}
        <View>
          <Text style={styles({ checkDimension: checkDimension }).header}>
            {t("ChangeLanguageHeader")}
          </Text>
          <View style={{ flexDirection: "row", height: 20, marginBottom: 20 }}>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("sv");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/swedish.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("en");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/english.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("dk");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/danish.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("fi");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/suomi.png")}
              />
            </TouchableHighlight>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}



