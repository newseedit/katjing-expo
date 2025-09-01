import React, {
  useState,
  useContext,
} from "react";
import {
  Text,
  View,
  TouchableOpacity,
  Platform,
  Linking,
  Alert
} from "react-native";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";
import { uploadSpreadsheet } from "../../../services/GoogleDrive";
import { filterEmojis } from "../../../services/HelperService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/ToastKatjing";
import GoogleAccess from "../../../services/GoogleAccess";

import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import CustomButton from "../../../components/CustomButton";


export const GoogleSettingsView = () => {
  
 


  const { login, logout, accessToken, refreshToken, refreshAccessToken } = GoogleAccess();

  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(googleSettingsViewStyle, themeSettings);

  const { t } = useTranslation();

  const [spreadsheetId, setSpreadsheetId] = useState(null);
  const [lastSynced, setLastSynced] = useState(null);

  React.useEffect(() => {
    const fetchSheetData = async () => {
      try {
        const storedData = await AsyncStorage.getItem("SheetData");
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          if (parsedData.sheetId) {
            setSpreadsheetId(parsedData.sheetId);
          }
          if (parsedData.lastSynced) {
            const syncedDate = new Date(parsedData.lastSynced);
            setLastSynced(syncedDate.toLocaleString());
          }
        }
      } catch (error) {
        console.log("Error fetching sheet data", error);
      }
    };
    fetchSheetData();
  }, []);

  const handleUploadSpreadSheet = async () => {
    try {
      if (!accessToken) return;

      console.log("Access Token", accessToken);
      console.log("Refresh Token", refreshToken);

      const paymentLog = await getPaymentLog();
      if (!paymentLog) {
        ToastKatjing(t("googleSheetToastEmptyStorage"));
        return false;
      }

      let accessTokenToUse = accessToken;

      let newSpreadSheet = await uploadSpreadsheet(accessTokenToUse, paymentLog);
      console.log("New Spreadsheet ID", newSpreadSheet);

      // if token expired → try refresh
      if (!newSpreadSheet) {
        console.log("Access token expired. Trying refresh...");

        const newAccessToken = await refreshAccessToken();
        console.log("New Access Token", newAccessToken);

        if (!newAccessToken) {
          ToastKatjing(t("googleSheetGenericError"));
          logout();
          return;
        }

        accessTokenToUse = newAccessToken;
        newSpreadSheet = await uploadSpreadsheet(accessTokenToUse, paymentLog);
        console.log("New Spreadsheet ID with new token", newSpreadSheet);
      }

      if (newSpreadSheet) {
        const syncedTime = new Date();

        // update storage with the latest token + sheet info
        const sheetData = {
          accessToken: accessTokenToUse,
          refreshToken: refreshToken,
          sheetId: newSpreadSheet,
          lastSynced: syncedTime,
        };
        await AsyncStorage.setItem("SheetData", JSON.stringify(sheetData));

        // update UI state
        setSpreadsheetId(newSpreadSheet);
        setLastSynced(syncedTime.toLocaleString());

        ToastKatjing(t("googleSheetToastSuccess"));

        Alert.alert(
          t("googleSheetDeleteLogTitle"),
          t("googleSheetDeleteLogMessage"),
          [
            { text: t("googleSheetDeleteLogNo"), style: "cancel" },
            {
              text: t("googleSheetDeleteLogYes"),
              onPress: () => {
                console.log("Payment Log deleted");
                AsyncStorage.removeItem("PaymentLog");
              },
            },
          ],
          { cancelable: true }
        );
      } else {
        ToastKatjing(t("googleSheetAddError"));
      }
    } catch (error) {
      console.error("Upload error", error);
      ToastKatjing(t("googleSheetGenericError"));
    }
  };


  const getPaymentLog = async () => {
    const paymentLog = JSON.parse(await AsyncStorage.getItem('PaymentLog'));
    console.log("PaymentLog", paymentLog);
    if (paymentLog) {
      // set headers in first row
      let jsonData = [];
      jsonData.push([
        t('sheetColumnId'),
        t('sheetColumnName'),
        t('sheetColumnPrice'),
        t('sheetColumnAmount'),
        t('sheetColumnPaid'),
        t('sheetColumnDate'),
      ]);

      // insert the payment data into the array
      paymentLog.forEach(entry => {
        entry.cart.forEach((item, itemIndex, arr) => {
          let rowItem = [
            item.id,
            filterEmojis(item.name),
            item.price,
            item.amount,
            '',
            '',
          ];
          jsonData.push(rowItem);
          if ((itemIndex + 1) == arr.length) {
            // last row is a sum row
            let rowItem = [
              '',
              t('sheetColumnSum'),
              '',
              '',
              entry.totalSum,
              entry.date,
            ];
            jsonData.push(rowItem);
          }
        });
      });
      return jsonData;
    } else {
      return null;
    }
  }

  const resetGoogleData = async () => {
    try {
      await AsyncStorage.removeItem("SheetData");
      logout();
      setSpreadsheetId(null);
      setLastSynced(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = async () => {
    login();
  };

  const handleUpload = async () => {
    if (!refreshToken) {
      // not logged in
      ToastKatjing(t('googleSheetRefreshTokenError'))
    } else {
      // first make sure we have a current access token
      const newAccessToken = await refreshAccessToken();
      if (newAccessToken) {
        // update the access token
        await AsyncStorage.setItem("SheetData", JSON.stringify({
          accessToken: newAccessToken,
          refreshToken: refreshToken,
          sheetId: spreadsheetId,
          lastSynced: lastSynced,
        }));
      }
      // then upload spreadsheet
      handleUploadSpreadSheet();
    }
  };

  const openLastSpreadsheet = async () => {
    try {
      if (spreadsheetId) {
        const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}`;
        Linking.openURL(url);
      } else {
        ToastKatjing(t('googleSheetOpenError'))
      }
    } catch (error) {
      console.log(error);
    }
  }

  if (!refreshToken) {
    // the user is not logged in
    return (
      <View style={styles.googleViewContainer}>
        <Text>{t('settingGoogleInfoText')}</Text>
        <View style={styles.googleButtonContainer}>
          <CustomButton
            icon={'login'}
            label={t("googleSignInBtn")}
            onPress={handleLogin}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
          />
        </View>
      </View>
    )
  }
  else {
    // the user is logged in
    return (
      <View style={styles.googleViewContainer}>
        <Text>{t("settingGoogleInfoText")}</Text>
        <View style={styles.googleButtonContainer}>
          <CustomButton
            icon={'logout'}
            label={t("googleSignoutBtn")}
            onPress={resetGoogleData}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
          />
        </View>
        <Text>{t("settingsGoogleSheetLastSync")} {lastSynced ? lastSynced : t('googleNotUploaded')}</Text>
        <View style={styles.googleButtonContainer}>
          <CustomButton
            icon={'upload'}
            label={t("googleUploadBtn")}
            onPress={handleUpload}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
          />
          <CustomButton
            icon={'bars'}
            label={t("googleBtnText")}
            onPress={openLastSpreadsheet}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
          />
        </View>
      </View>
    );
  }
};

const googleSettingsViewStyle = (context) => ({
  googleViewContainer: {
    flex: 1,
  },
  googleButtonSpace: {
    width: 15
  },
  googleButtonContainer: {
    flexDirection: "column",
    alignSelf: "flex-start",
    paddingTop: context.smallSpacing,
    paddingBottom: context.smallSpacing,
  },
});