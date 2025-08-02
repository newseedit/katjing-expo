import {
  Alert,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  TouchableHighlight,
  Image,
} from "react-native";
import React, { useState, useCallback, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { styles } from "./SettingsViewStyle";
import CustomRadioButton from "../../../components/CustomRadioButton";
import CustomCheckboxButton from "../../../components/CustomCheckboxButton";
import i18n from "../../../services/i18n";
import { SettingsContext } from "../../../context/SettingsContext";

export function SettingsView(props) {
  const { t } = useTranslation();

  // keep a separate variable for state values since they are used for updating state
  const [roundUpState, setRoundUpState] = useState(false);
  const [paymentMethodState, setPaymentMethodState] = useState("Swish");
  const [recipientNumberState, setRecipientNumberState] = useState("");
  const [recipientNameState, setRecipientNameState] = useState("");
  const [recipientMessageState, setRecipientMessageState] = useState("");
  const [childLockDataState, setChildLockDataState] = useState(null);

  const navigation = useNavigation();
  // context values are the global (outside this component) values
  const {
    helloWorld,
    recipientNumber, setRecipientNumber,
    recipientName, setRecipientName,
    recipientMessage, setRecipientMessage,
    paymentMethod, setPaymentMethod,
    language, setLanguage,
    roundUp, setRoundUp,
    saveSettings
  } = useContext(SettingsContext);

  // Select payment method
  const paymentOptions = [
    { id: "Swish", label: "Swish" },
    { id: "MoPDK", label: "Mobile Pay - DK" },
    { id: "MoPFI", label: "Mobile Pay - FI" },
  ];

  useEffect(() => {
    // on load update state settings from context
    setRoundUpState(roundUp);
    setPaymentMethodState(paymentMethod);
    setRecipientNumberState(recipientNumber);
    setRecipientNameState(recipientName);
    setRecipientMessageState(recipientMessage);
    setChildLockDataState(props.childLockData);
    const unsubscribe = navigation.addListener('blur', () => {
      console.log("SettingsView: Saving settings on blur");
      // Save settings when navigating away
      if (validateSettings()) {
        saveSettings();
      }
      else{
        console.warn("Settings are not valid, not saving.");
        // confirm navigation away if settings are not valid
        Alert.alert(
          t("settingsNotValidTitle"),
          t("settingsNotValidMessage"),
          [
            {
              text: t("settingsNotValidIgnore"),
            },
            {
              text: t("settingsNotValidCheck"),
              onPress: () => {
                // User cancelled navigation
                navigation.navigate('Settings');
              },
            },
          ]
        );
      }
    });
    return unsubscribe;
  }, [navigation, roundUp, paymentMethod, recipientNumber, recipientName, recipientMessage]);

  function validateSettings() {
    return (
      validateRecipientNumber() &&
      validateRecipientNumber() &&
      validateRecipientName() && 
      validateRecipientMessage() &&
      validatePaymentInfo()
    )
  }

  function validateRecipientNumber() {
    if (!recipientNumberState.length) {
      // If no recipient number is set, consider it valid
      return true;
    }
    // Validate recipient number using a regex
    const expNumber = /^[0-9]{6,}$/; // Swedish phone numbers are typically at least 6 digits
    return expNumber.test(recipientNumberState);
  }

  function validateRecipientName() {
    if (!recipientName.length) {
      // If no recipient name is set, consider it valid
      return true;
    }
    // Validate recipient name using a regex
    const expName = /^[a-zåäöA-ZÅÄÖ0-9\s]+$/; // Allow alphanumeric characters and spaces
    return expName.test(recipientName);
  }

  function validateRecipientMessage() {
    if (!recipientMessageState.length) {
      // If no recipient message is set, consider it valid
      return true;
    }
    // Validate recipient message using a regex
    // Allow all characters except emojis
    const expMessage = /^[^\p{Emoji}]+$/u;
    return expMessage.test(recipientMessageState);
  }

  function validatePaymentInfo() {
    if (!paymentMethodState) {
      // TODO: Show error for no payment method selected, should be impossible
      return false;
    }
    return true;
  }

  function updatePaymentMethod(method) {
    console.log("Updating payment method to:", method);
    setPaymentMethodState(method);
    setPaymentMethod(method);
    saveSettings(true);
  }

  function updateRecipientNumber(number) {
    console.log("Updating recipient number to:", number);
    const filteredTextNumber = number.replace(/[^0-9]/g, "");
    setRecipientNumberState(filteredTextNumber);
    if (validateRecipientNumber(filteredTextNumber)) {
      setRecipientNumber(filteredTextNumber);
      saveSettings();
    }
  }

  function updateRecipientName(name) {
    console.log("Updating recipient name to:", name);
    setRecipientNameState(name);
    if (validateRecipientName(name)) {
      setRecipientName(name);
      saveSettings();
    }
  }

  function updateRecipientMessage(message) {
    console.log("Updating recipient message to:", message);
    setRecipientMessageState(message);
    if (validateRecipientMessage(message)) {
      setRecipientMessage(message);
      saveSettings();
    }
  }

  function updateRoundUpActive() {
    console.log("Updating roundUp to:", !roundUpState);
    setRoundUp(!roundUpState); // save the setting context
    setRoundUpState(!roundUpState); // update the local state
    saveSettings();
  }

  function updateLanguage(languageState) {
    console.log("Updating language to:", languageState);
    setLanguage(languageState);
    saveSettings();
    i18n.changeLanguage(languageState);
  }

  function saveRecipientSettings(force = false) {
    if (validateRecipientNumber()) {
      setRecipientNumber(recipientNumberState);
    }
    if (validateRecipientName()) {
      setRecipientName(recipientNameState);
    }
    if (validateRecipientMessage()) {
      setRecipientMessage(recipientMessageState);
    }
    saveSettings(force);
  }

  function isChildLockActive() {
    return props.childLockData?.status === 'active';
  }


  return (

    <View style={styles.settingsContainer}>
      <Text style={styles.settingsPaymentHeader}>
        {t("SettingsPaymentHeader")}
      </Text>
      <SafeAreaView>
        <View style={styles.paymentOptionsContainer}>
          <Text style={styles.inputLabel}>
            {t("SettingsPaymentMethodAlternative")}
          </Text>
          <View style={styles.paymentOptionsRadioButtons}>
            {paymentOptions.map((option) => (
              <CustomRadioButton
                key={option.id}
                label={option.label}
                selected={paymentMethodState === option.id}
                onPress={() => {
                  if (paymentMethodState !== option.id) {
                    updatePaymentMethod(option.id);
                  }
                }}
                showRedDotted={false}
              />
            ))}
          </View>

        </View>
        <View style={styles.paymentNumberAndNameContainer}>
          <View style={{ flex: 20 }}>
            <Text style={styles.inputLabel}>
              {t("addSwishText1")}
            </Text>
            <TextInput
              style={[
                styles.inputText,
                (!validateRecipientNumber()) && styles.inputTextError,
              ]}
              value={recipientNumberState}
              placeholder={t("addSwishTextPlaceholder1")}
              keyboardType="numeric"
              onChangeText={(text) => {
                updateRecipientNumber(text);
              }}
            />
          </View>
          <View style={{ flex: 1 }}></View>
          <View style={{ flex: 20 }}>
            <Text style={styles.inputLabel}>
              {t("recipientNameText")}
            </Text>
            <TextInput
              style={[
                styles.inputText,
                (!validateRecipientName()) && styles.inputTextError,
              ]}
              value={recipientNameState}
              placeholder={t("recipientNameTextPlaceholder")}
              onChangeText={(text) => {
                updateRecipientName(text);
              }}
            />
          </View>
        </View>
        <View style={styles.paymentMessageContainer}>
          <Text style={styles.inputLabel}>
            {t("addSwishTextMessage")}
          </Text>
          <TextInput
            style={[
              styles.inputText,
              (!validateRecipientMessage() && styles.inputTextError),
            ]}
            value={recipientMessageState}
            placeholder={t("addSwishTextMessagePlaceholder")}
            onChangeText={(text) => {
              updateRecipientMessage(text);
            }}
          />
        </View>
        {/* Round up */}
        <View style={styles.roundUpContainer}>
          <Text style={styles.header}>
            {t("settingHeaderRoundUpInfo")}
          </Text>
          <Text style={styles.paragraph}>
            {t("settingsRoundUpExplained", { tip: t("settingsRoundUpItem") })}
          </Text>
          <View style={styles.roundUpCheckbox}>
            <CustomCheckboxButton
              key={'roundUpActive'}
              label={t('settingsRoundUpLabel')}
              selected={roundUpState}
              onPress={() => {
                updateRoundUpActive();
              }}
              showRedDotted={false}
            />
          </View>
        </View>

        <View style={styles.childLockContainer}>
          <Text style={styles.header}>
            {t("childLockHeader")}
          </Text>
          <Text style={styles.paragraph}>
            {t("settingHeaderLockInfo")}
          </Text>
          <View style={styles.childLockButtonsContainer}>
            {isChildLockActive() ? (
              <>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => {
                    props.setChildLockData({
                      status: "changePassword",
                      password: props.childLockData.password,
                    });
                    props.setChildLock(true);
                  }}
                >
                  <Text style={styles.buttonText}>
                    {t("childlockChangeBtnText")}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => {
                    props.disableChildLock();
                  }}
                >
                  <Text style={styles.buttonText}>
                    {t("activeChildLockDeactivateBtn")}
                  </Text>
                </TouchableOpacity>
              </>
            ) : null}
            {!isChildLockActive() ? (
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  props.setChildLock(true);
                }}
              >
                <Text style={styles.buttonText}>
                  {t("childLockBtn")}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
        {/* Language settings */}
        <View>
          <Text style={styles.header}>
            {t("ChangeLanguageHeader")}
          </Text>
          <View style={styles.languageOptionsContainer}>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("sv");
              }}
            >
              <Image
                style={styles.languageOptionFlag}
                source={require("../../../assets/swedish.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("en");
              }}
            >
              <Image
                style={styles.languageOptionFlag}
                source={require("../../../assets/english.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("dk");
              }}
            >
              <Image
                style={styles.languageOptionFlag}
                source={require("../../../assets/danish.png")}
              />
            </TouchableHighlight>
            <TouchableHighlight
              onPress={() => {
                updateLanguage("fi");
              }}
            >
              <Image
                style={styles.languageOptionFlag}
                source={require("../../../assets/suomi.png")}
              />
            </TouchableHighlight>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}



