import {
  Alert,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
} from "react-native";
import React, {
  useState,
  useContext,
  useEffect,
  useCallback,
} from "react";
import { useTranslation } from "react-i18next";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { settingsViewStyle } from "./SettingsViewStyle";
import CustomRadioButton from "../../../components/CustomRadioButton";
import CustomCheckboxButton from "../../../components/CustomCheckboxButton";
import i18n from "../../../services/i18n";
import { SettingsContext } from "../../../context/SettingsContext";
import { ToastKatjing } from '../../../services/ToastKatjing';
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import CustomButton from "../../../components/CustomButton";
import { GoogleSettingsView } from "./GoogleSettingsView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import JWTSettingsService from '../../../services/JWTSettingsService';
import { encodeSettings } from 'settings-jwt-lib';
import QRCode from 'react-native-qrcode-svg';

export function SettingsView(props) {
  const { t } = useTranslation();

  // keep a separate variable for state values since they are used for updating state
  const [roundUpState, setRoundUpState] = useState(false);
  const [paymentMethodState, setPaymentMethodState] = useState("Swish");
  const [recipientNumberState, setRecipientNumberState] = useState("");
  const [recipientNameState, setRecipientNameState] = useState("");
  const [recipientMessageState, setRecipientMessageState] = useState("");
  const [dangerZone, setDangerZone] = useState(false);

  const navigation = useNavigation();
  // context values are the global (outside this component) values
  const {
    settings,
    recipientNumber, setRecipientNumber,
    recipientName, setRecipientName,
    recipientMessage, setRecipientMessage,
    paymentMethod, setPaymentMethod,
    setLanguage,
    roundUp, setRoundUp,
    childLock, setChildLock,
    saveSettings,
    clearSettings,
  } = useContext(SettingsContext);

  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(settingsViewStyle, themeSettings);

  // Select payment method
  const paymentOptions = [
    { id: "Swish", label: "Swish" },
    { id: "MoPDK", label: "Mobile Pay - DK" },
    { id: "MoPFI", label: "Mobile Pay - FI" },
  ];

const jwt = encodeSettings(settings);
const base64Jwt = typeof btoa === 'function' ? btoa(jwt) : Buffer.from(jwt, 'utf-8').toString('base64');
const shareLink = `https://katjing.newseed.se/app/share-settings/#${base64Jwt}`;
console.log("Share Link: ", shareLink);

  useEffect(() => {
    // on load update state settings from context
    setRoundUpState(roundUp);
    setPaymentMethodState(paymentMethod);
    setRecipientNumberState(recipientNumber);
    setRecipientNameState(recipientName);
    setRecipientMessageState(recipientMessage);
    const unsubscribe = navigation.addListener('blur', () => {
      console.log("SettingsView: Saving settings on blur");
      // Save settings when navigating away
      if (validateSettings()) {
        saveSettings();
      }
      else {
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

  useFocusEffect(
    useCallback(() => {
      // always set danger zone false after navigation
      setDangerZone(false);
    }, [])
  );

  function validateSettings() {
    return (
      validateRecipientNumber() &&
      validateRecipientName() &&
      validateRecipientMessage() &&
      validatePaymentInfo()
    )
  }

  function validateRecipientNumber(number = recipientNumberState) {
    if (!number?.length) {
      // If no recipient number is set, consider it valid
      return true;
    }
    // Validate recipient number using a regex
    const expNumber = /^[0-9]{6,}$/; // Swedish phone numbers are typically at least 6 digits
    return expNumber.test(number);
  }

  function validateRecipientName(name = recipientNameState) {
    if (!name?.length) {
      // If no recipient name is set, consider it valid
      return true;
    }
    // Validate recipient name using a regex
    const expName = /^[a-zåäöA-ZÅÄÖ0-9\s]+$/; // Allow alphanumeric characters and spaces
    return expName.test(name);
  }

  function validateRecipientMessage(message = recipientMessageState) {
    if (!message?.length) {
      // If no recipient message is set, consider it valid
      return true;
    }
    // Validate recipient message using a regex
    const expMessage = /^[a-zA-Z0-9åäöÅÄÖ\!\?\(\)\,\.\\\-\:\;\# ]+$/; // Allow alphanumeric characters and spaces
    return expMessage.test(message);
  }

  function validatePaymentInfo(method = paymentMethodState) {
    if (!method) {
      // TODO: Show error for no payment method selected, should be impossible
      return false;
    }
    return true;
  }

  function updatePaymentMethod(method) {
    setPaymentMethodState(method);
    setPaymentMethod(method);
    saveSettings(true);
  }

  function updateRecipientNumber(number) {
    number = number.replace(/[^0-9]/g, "");
    setRecipientNumberState(number);
    setRecipientNumber(number);
    saveSettings();
  }

  function updateRecipientName(name) {
    name = filterTextInput(name);
    setRecipientNameState(name);
    setRecipientName(name);
    saveSettings();
  }

  function updateRecipientMessage(message) {
    message = filterTextInput(message);
    setRecipientMessageState(message);
    setRecipientMessage(message);
    saveSettings();
  }

  function filterTextInput(text) {
    // Filter input to allow only alphanumeric characters and some special characters
    const newText = text.replace(/[^a-zA-Z0-9åäöÅÄÖ\!\?\(\)\,\.\\\-\:\;\# ]/g, '');
    if (newText != text) {
      ToastKatjing(t("settingsInputInvalidCharacters"));
    }
    return newText;
  }

  function updateRoundUpActive() {
    setRoundUp(!roundUpState); // save the setting context
    setRoundUpState(!roundUpState); // update the local state
    saveSettings();
  }

  function updateLanguage(languageState) {
    setLanguage(languageState);
    saveSettings();
    i18n.changeLanguage(languageState);
  }

  function isChildLockActive() {
    return childLock ? true : false;
  }

  function deactivateChildLock() {
    setChildLock(null);
    saveSettings(true);
    ToastKatjing(t("ChildLockDeactivated"));
  }

  function toggleDangerZone() {
    if (dangerZone) {
      // if danger zone is already active, deactivate it
      setDangerZone(false);
      return;
    }
    else {
      // confirm before activating danger zone
      Alert.alert(
        t("dangerZoneConfirmTitle"),
        t("dangerZoneConfirmMessage"),
        [
          {
            text: t("dangerZoneAlertCancel"),
            style: "cancel"
          },
          {
            text: t("dangerZoneAlertConfirm"),
            style: "destructive",
            onPress: () => setDangerZone(true)
          }
        ]
      );
    }
  }

  function resetPaymentData() {
    if (!dangerZone) {
      // if danger zone is not active, show a warning
      ToastKatjing(t("dangerZoneNotActive"));
      return;
    }
    Alert.alert(
      t("resetPaymentDataTitle"),
      t("resetPaymentDataMessage"),
      [
        {
          text: t("dangerZoneAlertCancel"),
          style: "cancel"
        },
        {
          text: t("dangerZoneAlertReset"),
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem("PaymentLog");
            ToastKatjing(t("paymentDataResetSuccess"));
          }
        }
      ]
    );
  }

  function resetAllSettings() {
    if (!dangerZone) {
      // if danger zone is not active, show a warning
      ToastKatjing(t("dangerZoneNotActive"));
      return;
    }
    Alert.alert(
      t("resetAllSettingsTitle"),
      t("resetAllSettingsMessage"),
      [
        {
          text: t("dangerZoneAlertCancel"),
          style: "cancel"
        },
        {
          text: t("dangerZoneAlertReset"),
          style: "destructive",
          onPress: () => {
            AsyncStorage.clear(); // delete everything
            clearSettings();
            ToastKatjing(t("settingsResetSuccess"));
          }
        }
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {t("SettingsPaymentHeader")}
      </Text>
      <View style={styles.container}>
        <Text style={styles.inputLabel}>
          {t("SettingsPaymentMethodAlternative")}
        </Text>
        <View style={styles.container}>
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
            {t("recipientNumberLabel")}
          </Text>
          <TextInput
            style={[
              styles.inputText,
              (!validateRecipientNumber()) && styles.inputTextError,
            ]}
            value={recipientNumberState}
            placeholder={t("recipientNumberTextPlaceholder")}
            keyboardType="numeric"
            onChangeText={(text) => {
              updateRecipientNumber(text);
            }}
          />
        </View>
        <View style={{ flex: 1 }}></View>
        <View style={{ flex: 20 }}>
          <Text style={styles.inputLabel}>
            {t("recipientNameLabel")}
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
          {t("recipientMessageLabel")}
        </Text>
        <TextInput
          style={[
            styles.inputText,
            (!validateRecipientMessage() && styles.inputTextError),
          ]}
          value={recipientMessageState}
          placeholder={t("recipientMessageTextPlaceholder")}
          onChangeText={(text) => {
            updateRecipientMessage(text);
          }}
        />
      </View>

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

      <View style={styles.googleReportContainer}>
        <Text style={styles.header}>
          {t("settingHeaderGoogleInfo")}
        </Text>
        <GoogleSettingsView />
      </View>

      <View style={styles.childLockContainer}>
        <Text style={styles.header}>
          {t("childLockHeader")}
        </Text>
        {isChildLockActive() ?
          <View style={styles.container}>
            <Text style={styles.paragraph}>
              {t("activeChildLockChangePassInfo")}
            </Text>
            <View style={styles.childLockButtonsContainer}>
              <CustomButton
                icon={"unlock"}
                label={t("activeChildLockDeactivateBtn")}
                styleContainer={styles.button}
                styleLabel={styles.buttonText}
                onPress={() => {
                  deactivateChildLock();
                }}
              />
            </View>
          </View>
          :
          <View style={styles.container}>
            <Text style={styles.paragraph}>
              {t("settingHeaderLockInfo")}
            </Text>
            <View style={styles.childLockButtonsContainer}>
              <CustomButton
                icon={"lock"}
                label={t("childLockBtn")}
                styleContainer={styles.button}
                styleLabel={styles.buttonText}
                onPress={() => {
                  navigation.navigate("ChildLock");
                }}
              />
            </View>
          </View>
        }
      </View>
      {/* Language settings */}
      <View>
        <Text style={styles.header}>
          {t("ChangeLanguageHeader")}
        </Text>
        <View style={styles.languageOptionsContainer}>
          <Pressable
            onPress={() => {
              updateLanguage("sv");
            }}
          >
            <Image
              style={styles.languageOptionFlag}
              source={require("../../../assets/swedish.png")}
            />
          </Pressable>
          <Pressable
            onPress={() => {
              updateLanguage("en");
            }}
          >
            <Image
              style={styles.languageOptionFlag}
              source={require("../../../assets/english.png")}
            />
          </Pressable>
          <Pressable
            onPress={() => {
              updateLanguage("dk");
            }}
          >
            <Image
              style={styles.languageOptionFlag}
              source={require("../../../assets/danish.png")}
            />
          </Pressable>
          <Pressable
            onPress={() => {
              updateLanguage("fi");
            }}
          >
            <Image
              style={styles.languageOptionFlag}
              source={require("../../../assets/suomi.png")}
            />
          </Pressable>
        </View>
      </View>

      {/* Import / Export Settings */}

      <View>
        <Text style={styles.header}>
          {t("importExportSettingsHeader")}
        </Text>
        <Text style={styles.paragraph}>
          {t("importExportSettingsInfo")}
        </Text>
        <View style={styles.importExportButtonsContainer}>
          <CustomButton
            icon={"export"}
            label={t("exportSettingsBtn")}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
            onPress={() => {
              navigation.navigate("ExportSettings");
            }}
          />
          <QRCode value={shareLink} size={200} />
        </View>
      </View>

      <View>
        <Text style={styles.header}>
          {t("dangerZoneHeader")}
        </Text>
        <Text style={styles.paragraph}>
          {t("dangerZoneInformation")}
        </Text>
        <View style={styles.dangerZoneButtonsContainer}>
          <CustomButton
            icon={"warning"}
            label={t("dangerZoneActivateBtn")}
            styleContainer={[styles.button, styles.buttonDanger]}
            styleLabel={[styles.buttonText, styles.buttonTextWarning]}
            onPress={toggleDangerZone}
          />
        </View>
        <Text style={styles.paragraph}>
          {t("dangerZoneResetPaymentInformation")}
        </Text>
        <View style={styles.dangerZoneButtonsContainer}>
          <CustomButton
            icon={"delete"}
            label={t("dangerZoneResetPaymentButton")}
            styleContainer={[styles.button, dangerZone ? styles.buttonDanger : styles.buttonInactive]}
            styleLabel={[styles.buttonText, dangerZone ? styles.buttonDanger : styles.buttonTextInactive]}
            onPress={resetPaymentData}
          />
        </View>
        <Text style={styles.paragraph}>
          {t("dangerZoneResetSettingsInformation")}
        </Text>
        <View style={styles.dangerZoneButtonsContainer}>
          <CustomButton
            icon={"delete"}
            label={t("dangerZoneResetSettingsButton")}
            styleContainer={[styles.button, dangerZone ? styles.buttonDanger : styles.buttonInactive]}
            styleLabel={[styles.buttonText, dangerZone ? styles.buttonDanger : styles.buttonTextInactive]}
            onPress={resetAllSettings}
          />
        </View>
      </View>

    </View >
  );
}



