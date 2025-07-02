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
import i18n from "../../../services/i18n";
import { SwishContext } from "./swishContext";





export function SettingsView(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState("Swish");
  const [swishNumber, setSwishNumber] = useState("");
  const [swishName, setSwishName] = useState("");
  const [message, setMessage] = useState("");
  const [InputErrorSwishnumber, setInputErrorSwishnumber] = useState();
  const navigation = useNavigation();
  const { isSwishSaved, setIsSwishSaved, hasTriedToNavigate, setHasTriedToNavigate } = useContext(SwishContext);
  const [hasInteractedSwishNumber, setHasInteractedSwishNumber] = useState(false);
  const [hasInteractedSwishName, setHasInteractedSwishName] = useState(false);
  const [hasInteractedMessage, setHasInteractedMessage] = useState(false);
  const [hasInteractedRadioButton, setHasInteractedRadioButton] = useState(false);

  const [useUnifiedButton, setUseUnifiedButton] = useState(false);
  const [] = useState(false);

  // Select payment method
  const paymentOptions = [
    { id: "Swish", label: "Swish" },
    { id: "MoPDK", label: "Mobile Pay - DK" },
    { id: "MoPFI", label: "Mobile Pay - FI" },
  ];

  useFocusEffect(
    useCallback(() => {
      const getSwish = async () => {
        const swishData = JSON.parse(await AsyncStorage.getItem("Swish"));
        if (swishData) {
          setMessage(swishData.message);
          setSwishName(swishData.swishName);
          setSwishNumber(swishData.swishNumber);
          setIsSwishSaved(true);
        }
        try {
          const unifiedButtonState = await AsyncStorage.getItem("useUnifiedButton");
          if (unifiedButtonState !== null) {
            setUseUnifiedButton(JSON.parse(unifiedButtonState));
          }
        } catch (e) {
          console.error("Failed to load unified button state", e);
        }
      };
      getSwish();
    }, [])
  );



  function validatePaymentInfo() {
    setHasTriedToNavigate(true);
    const expPrice = /^[0-9]{1,}$/;
    if (!selectedOption) {
      setHasInteractedRadioButton(true); // So error can be shown
      isValid = false;
    }

    if (expPrice.test(swishNumber.valueOf())) {
      setInputErrorSwishnumber("");
      savePaymentMethod();
      setUseUnifiedButton(true);
      AsyncStorage.setItem("useUnifiedButton", JSON.stringify(true));
    } else {
      setInputErrorSwishnumber(t("inputMessageSwishNumber"));
    }
  }

  function savePaymentMethod() {
    setIsSwishSaved(true);
    setHasTriedToNavigate(false);
    onPressAddPayment(
      selectedOption,
      swishNumber,
      swishName,
      filterEmojis(message),
      t("savedSwish"),
      t("errorSaved")
    );
    setHasInteractedMessage(false);
    setHasInteractedSwishName(false);
    setHasInteractedSwishNumber(false);
    setHasInteractedRadioButton(false);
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
            onPressDeleteSwish(t("swishRemove"));
            setSwishNumber("");
            setSwishName("");
            setMessage("");
            setUseUnifiedButton(false);
            AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
            setHasInteractedMessage(false);
            setHasInteractedSwishName(false);
            setHasInteractedSwishNumber(false);
            setHasInteractedRadioButton(false);
          }
        }
      ]
    );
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
                  setSelectedOption(option.id);
                  setUseUnifiedButton(false);
                  setIsSwishSaved(false);
                  setHasInteractedRadioButton(true);
                  setHasTriedToNavigate(true);
                  AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
                }}
                showRedDotted={hasTriedToNavigate && hasInteractedRadioButton && selectedOption === option.id}
              />
            ))}
          </View>

        </View>
        <View
          style={styles({ checkDimension: checkDimension }).swishInnerContainer}
        >
          <View
            style={
              styles({ checkDimension: checkDimension }).swishNumberNameView
            }
          >
            <View style={{ flex: 1 }}>
              <Text style={styles({ checkDimension: checkDimension }).text}>
                {t("addSwishText1")}
              </Text>
              <TextInput
                style={[
                  styles({ checkDimension }).textInput,
                  (!isSwishSaved && hasTriedToNavigate && hasInteractedSwishNumber) && styles({ checkDimension }).errorInput,
                ]}
                value={swishNumber}
                placeholder={t("addSwishTextPlaceholder1")}
                keyboardType="numeric"
                onChangeText={(text) => {
                  const filteredText = text.replace(/[^0-9]/g, "");
                  setSwishNumber(filteredText);

                  if (filteredText.length === 0) {
                    setUseUnifiedButton(true);
                    setIsSwishSaved(true);
                    setHasInteractedSwishNumber(false);
                    setHasTriedToNavigate(false);
                  } else {
                    setUseUnifiedButton(false);
                    setIsSwishSaved(false);
                    setHasInteractedSwishNumber(true);
                    setHasTriedToNavigate(true);
                  }

                  AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
                }}
              />
            </View>
            <View style={{ width: 20 }}></View>
            <View style={{ flex: 1 }}>
              <Text style={styles({ checkDimension: checkDimension }).text}>
                {t("swishNameText")}
              </Text>
              <TextInput
                style={[
                  styles({ checkDimension }).textInput,
                  (!isSwishSaved && hasTriedToNavigate && hasInteractedSwishName) && styles({ checkDimension }).errorInput,
                ]}
                value={swishName}
                placeholder={t("swishNameTextPlaceholder")}
                onChangeText={(text) => {
                  const filteredText = text.replace(/[^a-zA-Z0-9\s]/g, "");

                  setSwishName(filteredText);

                  if (filteredText.length === 0) {
                    // Optional: reset related flags
                    setUseUnifiedButton(true);
                    setIsSwishSaved(true);
                    setHasInteractedSwishName(false);
                    setHasTriedToNavigate(false);
                  } else {
                    setUseUnifiedButton(false);
                    setIsSwishSaved(false);
                    setHasInteractedSwishName(true);
                    setHasTriedToNavigate(true);
                  }

                  AsyncStorage.setItem("useUnifiedButton", JSON.stringify(false));
                }}
              />
            </View>
          </View>
          <Text>{InputErrorSwishnumber}</Text>
          <Text style={styles({ checkDimension: checkDimension }).text}>
            {t("addSwishTextMessage")}
          </Text>
          <TextInput
            style={[
              styles({ checkDimension }).textInputMessage,
              (!isSwishSaved && hasTriedToNavigate && hasInteractedMessage) && styles({ checkDimension }).errorInput
            ]}
            value={message}
            placeholder={t("addSwishTextMessagePlaceholder")}
            onChangeText={(text) => {
              const filteredText = text.replace(/[^a-zA-Z0-9\s]/g, "");

              setMessage(filteredText);  // FIXED: was mistakenly calling setSwishNumber!

              if (filteredText.length === 0) {
                setUseUnifiedButton(true);
                setIsSwishSaved(true);
                setHasInteractedMessage(false);
                setHasTriedToNavigate(false);
              } else {
                setUseUnifiedButton(false);
                setIsSwishSaved(false);
                setHasInteractedMessage(true);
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
            (swishNumber || swishName || message || hasInteractedRadioButton) ? (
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
                i18n.changeLanguage("sv");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/swedish.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                i18n.changeLanguage("en");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/english.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                i18n.changeLanguage("dk");
              }}
            >
              <Image
                style={styles({ checkDimension: checkDimension }).iconflags}
                source={require("../../../assets/danish.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                i18n.changeLanguage("fi");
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



