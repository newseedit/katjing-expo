import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  Platform,
  StyleSheet,
  Linking,
  Dimensions,
  useWindowDimensions
} from "react-native";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";
import { uploadSpreadsheet } from "../../../services/GoogleDrive";
import { filterEmojis } from "../../../services/filterEmojis";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/Toast";

// const redirectUri = AuthSession.makeRedirectUri()

export const GoogleSignInComponent = (props) => {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const [accessToken, setAccessToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [spreadsheetId, setSpreadsheetId] = useState(null);
  const [lastSynced, setLastSynced] = useState(null);
  const webClientId =
    "503987732124-2g4gm2ou3klb9qmvtimfhv3c45h54v5b.apps.googleusercontent.com";
    //"459133340580-4ofdto0tt267465krdgregk7kqhiuo80.apps.googleusercontent.com";
  const iosClientId =
    "503987732124-2g4gm2ou3klb9qmvtimfhv3c45h54v5b.apps.googleusercontent.com";
  const androidClientId =
    "503987732124-hatvig36vbj0gfsbue68ca3r8h2rde3b.apps.googleusercontent.com";
    //"459133340580-hc1686nj3crvedjrh5hn77bs747dv30o.apps.googleusercontent.com";
  const useProxy = Platform.select({ default: false });
  const { t } = useTranslation();

  let redirectUri = "katjing.newseed.se://";
  if (Platform.OS === "android") {
    redirectUri = "se.newseed.katjing:/oauthredirect";
  }
  const [request, response, promptAsync] = Google.useAuthRequest({
    // webClientId: webClientId,
    iosClientId: iosClientId,
    androidClientId: androidClientId,
    scopes: ["https://www.googleapis.com/auth/drive.file"],
    redirectUri: redirectUri,
  });

  useEffect(() => {
    // this happens in a callback from the async login
    if (response !== null) {
      loginAsync();
    }
  }, [response]);

  const refreshAccessToken = async () => {
    try {
      const response = await AuthSession.refreshAsync(
        {
          clientId: Platform.OS === "ios" ? iosClientId : androidClientId,
          refreshToken: refreshToken,
        },
        {
          tokenEndpoint: "https://oauth2.googleapis.com/token",
        }
      );
      return response.accessToken;
    } catch (error) {
      console.log(error);
    }
  };

  const handleUploadSpreadSheet = async () => {
    try {
      if (accessToken) {

        const paymentLog = await getPaymentLog();
        if (!paymentLog) {
          ToastKatjing(t('googleSheetToastEmptyStorage'));
          return false;
        }

        const newSpreadSheet = await uploadSpreadsheet(accessToken,paymentLog);
        if (newSpreadSheet) {
          // everything went well, save the sheet id and last synced date
          const sheetData = {
            accessToken: accessToken,
            refreshToken: refreshToken,
            sheetId: newSpreadSheet,
            lastSynced: new Date(),
          };
          // save the sheet data to local storage for reference
          await AsyncStorage.setItem("SheetData", JSON.stringify(sheetData));
          setSpreadsheetId(newSpreadSheet);
          setLastSynced(new Date().toLocaleString());
          // clear the log for next upload
          AsyncStorage.removeItem('PaymentLog');
          ToastKatjing(t('googleSheetToastSuccess'));
        }
        else {
          ToastKatjing(t('googleSheetAddError'));
        }
      }
    } catch (error) {
      console.log(error);
      ToastKatjing(t('googSheeetNoAccess'));
    }

  };

  const getPaymentLog = async () => {
    const paymentLog = JSON.parse(await AsyncStorage.getItem('PaymentLog'));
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
          if ((itemIndex+1) == arr.length){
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

  const loginAsync = async () => {
    try {
      if (response?.type === "success") {
        const sheetData = {
          accessToken: response.authentication.accessToken,
          refreshToken: response.authentication.refreshToken,
          sheetId: null,
          lastSynced: null,
        };
        await AsyncStorage.setItem("SheetData", JSON.stringify(sheetData));
        setAccessToken(sheetData.accessToken);
        setRefreshToken(sheetData.refreshToken);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const resetGoogleData = async () => {
    try {
      await AsyncStorage.removeItem("SheetData");
      setAccessToken(null);
      setRefreshToken(null);
      setSpreadsheetId(null);
      setLastSynced(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = async () => {
    promptAsync({ useProxy, showInRecents: true });
  };

  const handleNotLoggedIn = async () => {
    ToastKatjing(t('googleSheetNotLoggedIn'));
  };

  const handleUpload = async () => {
    if (!refreshToken) {
      // not logged in
      ToastKatjing(t('googleSheetRefreshTokenError'))
    } else {
      // first make sure we have a current access token
      const newAccessToken = await refreshAccessToken();
      setAccessToken(newAccessToken);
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

  if (!refreshToken){
    // the user is not logged in
    return (
      <View style={styles({ checkDimension: checkDimension }).googleViewContainer}>
        <Text>{t('settingGoogleInfoText')}</Text>
        <View style={styles({ checkDimension: checkDimension }).googleButtonContainer}>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButtonDisabled} onPress={() => { handleNotLoggedIn(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonTextDisabled}>{t("googleUploadBtn")}</Text>
          </TouchableOpacity>
          <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButtonDisabled} onPress={() => { handleNotLoggedIn(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonTextDisabled}>{t("googleBtnText")}</Text>
          </TouchableOpacity>
          <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { handleLogin(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("googleSignInBtn")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }
  else{
    // the user is logged in
    return (
      <View style={styles({ checkDimension: checkDimension }).googleViewContainer}>
        <Text>{t("settingsGoogleSheetLastSync")} { lastSynced ? lastSynced : t('googleNotUploaded') }</Text>
        <View style={styles({ checkDimension: checkDimension }).googleButtonContainer}>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { handleUpload(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("googleUploadBtn")}</Text>
          </TouchableOpacity>
          <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { openLastSpreadsheet(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("googleBtnText")}</Text>
          </TouchableOpacity>
          <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { resetGoogleData(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("googleSignoutBtn")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
};

const styles = ({checkDimension}) => StyleSheet.create({
  googleViewContainer: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  googleButtonSpace: {
    width: 20
  },
  googleButtonContainer: {
    flexDirection: "row",
    paddingTop: 20,
    paddingBottom: 20
  },
  googleButton: {
    borderWidth: 1,
    borderColor: "#457F24",
    borderRadius: 10,
    flex: 1,
  },
  googleButtonDisabled: {
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 10,
    flex: 1,
  },
  googleButtonText: {
    color: "#457F24",
    fontSize: checkDimension? 18 : 15,
    fontWeight: "bold",
    padding: checkDimension? 10 : 5,
    textAlign: "center",
    fontFamily: "Avenir"
  },
  googleButtonTextDisabled: {
    color: "gray",
    fontSize: checkDimension? 18 : 15,
    fontWeight: "bold",
    padding: checkDimension? 10 : 5,
    textAlign: "center",
    fontFamily: "Avenir"
  }

});