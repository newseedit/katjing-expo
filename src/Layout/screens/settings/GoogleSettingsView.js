import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  Platform,
  StyleSheet,
  Linking,
  Dimensions,
  useWindowDimensions,
  Alert
} from "react-native";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";
import { uploadSpreadsheet } from "../../../services/GoogleDrive";
import { filterEmojis } from "../../../services/filterEmojis";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/Toast";
import useGoogleLogin from "./useGoogleLogin";


export const GoogleSignInComponent = ({ handleDeletePaymentLog }) => {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const [spreadsheetId, setSpreadsheetId] = useState(null);
  const [lastSynced, setLastSynced] = useState(null);
  const useProxy = Platform.select({ default: false });
  const { t } = useTranslation();

  const {login, logout, accessToken, refreshToken, refreshAccessToken} = useGoogleLogin();

  const handleUploadSpreadSheet = async () => {
    try {
      if (accessToken) {
        console.log("Access Token", accessToken);

        const paymentLog = await getPaymentLog();
        if (!paymentLog) {
          ToastKatjing(t('googleSheetToastEmptyStorage'));
          return false;
        }

        const newSpreadSheet = await uploadSpreadsheet(accessToken,paymentLog);
        console.log("new",newSpreadSheet);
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
          
          ToastKatjing(t('googleSheetToastSuccess'));
          // show the Alert DO you want to delete the payment log or not
        
          Alert.alert(
            t('googleSheetDeleteLogTitle'),
            t('googleSheetDeleteLogMessage'),
            [
              {
                text: t('googleSheetDeleteLogNo'),
                style: 'cancel',
              },
              {
                text: t('googleSheetDeleteLogYes'),
                onPress: () => {
                  console.log("Payment Log deleted");
                  AsyncStorage.removeItem('PaymentLog');
                  handleDeletePaymentLog();
                },
              },
            ],
            { cancelable: true }
          );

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

  if (!refreshToken){
    // the user is not logged in
    return (
      <View style={styles({ checkDimension: checkDimension }).googleViewContainer}>
        <Text>{t('settingGoogleInfoText')}</Text>
        <View style={styles({ checkDimension: checkDimension }).googleButtonContainer}>
          {/* <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButtonDisabled} onPress={() => { handleNotLoggedIn(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonTextDisabled}>{t("googleUploadBtn")}</Text>
          </TouchableOpacity>
          <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
          <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButtonDisabled} onPress={() => { handleNotLoggedIn(); }}>
            <Text style={styles({ checkDimension: checkDimension }).googleButtonTextDisabled}>{t("googleBtnText")}</Text>
          </TouchableOpacity> */}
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
    width: 15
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