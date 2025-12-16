import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import { decodeSettings } from 'settings-jwt-lib';
import { SettingsContext } from '../../../context/SettingsContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ThemeContext } from '../../../context/ThemeContext';
import ThemeService from '../../../services/ThemeService';
import { ImportSettingsStyle } from './ImportSettingsStyle';
import { useTranslation } from "react-i18next";
import CustomButton from '../../../components/CustomButton';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { AntDesign } from "@expo/vector-icons";
import Constants from 'expo-constants';
import { decodeBase64 } from "../../../services/HelperService";
import { ToastKatjing } from '../../../services/ToastKatjing';

export const ImportSettings = ({ importJwt = null }) => {
  const [inputLink, setInputLink] = useState('');
  const [decodedSettings, setDecodedSettings] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const route = useRoute();

  const { setSettings } = useContext(SettingsContext);
  const navigation = useNavigation();

  const [ permission, requestPermission ] = useCameraPermissions();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(ImportSettingsStyle, themeSettings);
  const { t } = useTranslation();
  const jwtParam = route?.params?.importJwt ?? importJwt ?? null; // This will be the token from the URL (prefer route params)
  const JWT_SECRET = Constants.expoConfig?.extra?.JWT_SECRET;


  const extractJwtFromUrl = (url) => {
    const match = url?.match(/app\/share-settings\/\#(.+)$/);
    console.log('Extracting JWT from URL:', url, 'Match:', match);
    if (match) {
      try {
        return decodeBase64(match[1]);
      } catch (e) {
        console.log(e);
        handleError('Could not decode the link.');
        return null;
      }
    } else {
      handleError('No valid settings link found.');
      return null;
    }
  };

  // check the deep link param on mount
  useEffect(() => {
    if (jwtParam) {
      const jwtString = extractJwtFromUrl(jwtParam);
      handleJwtDecodeSettings(jwtString);
    }
  }, [jwtParam]);

  const handleJwtDecodeSettings = (jwt) => {
    if (jwt) {
      try {
        const settings = decodeSettings(jwt, JWT_SECRET);
        if (settings) {
          setDecodedSettings(settings);
        } else {
          handleError(t('InvalidImportError'));
        }
      } catch (e) {
        console.error('Failed to decode settings:', e);
        handleError(t('InvalidImportError'));
      }
    }
    else{
      handleError(t('InvalidImportError'));
    }
  };

  // Import settings handler
  const handleImport = () => {
    if (!decodedSettings) return;
    Alert.alert(
      t('ImportAppDataHeader'),
      t('DecodedSettingsInfo'),
      [
        { text: t('DecodedSettingsCancel'), style: "cancel" },
        {
          text: t('DecodedSettingsImport'),
          style: "destructive",
          onPress: () => {
            setSettings(decodedSettings);
            resetState();
            navigation.navigate('Settings');
          }
        }
      ]
    );
  };

  const handleCancelImport = () => {
    resetState();
  };

  const handleError = (message) => {
    resetState();
    ToastKatjing(message);
  }

  const resetState = () => {
    setDecodedSettings(null);
    setInputLink('');
  }

  // Paste/import from input
  const handlePasteImport = () => {
    const jwtString = extractJwtFromUrl(inputLink);
    handleJwtDecodeSettings(jwtString);
  };

  // Handle QR code scanned
  const handleBarcodeScanned = ({ data }) => {
    if (!data) return;
    if (!showCamera) return;
    setShowCamera(false);
    const jwtString = extractJwtFromUrl(data);
    handleJwtDecodeSettings(jwtString);
  };

  const handleShowCamera = async () => {
    const { granted } = await requestPermission();
    if (granted) {
      setShowCamera(true);
    } else {
      handleError(t('CameraPermissionDenied'));
    }
  }

  const handleCloseImport = () => {
    resetState();
    navigation.navigate('Settings');
  }

  console.log('showCamera', showCamera)
  // Show fullscreen camera
  if (showCamera) {
    return (
      <View style={StyleSheet.absoluteFill}>
        <>
          <CameraView
            onBarcodeScanned={handleBarcodeScanned}
            style={StyleSheet.absoluteFill}
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          />
          <View style={{ position: 'absolute', bottom: 40, alignSelf: 'center' }}>
            <CustomButton
              icon="close"
              label={t("CloseCamera")}
              onPress={() => setShowCamera(false)}
              styleContainer={styles.button}
              styleLabel={styles.buttonText}
            />
          </View>
        </>
      </View>
    );
  }
  // else if (jwt && !decodedSettings){
  //  TODO: add loading/abort screen here if needed?
  // }
  else if (decodedSettings){
    return (
      <View style={styles.importContainer}>
        <View style={styles.headerText}>
          <Text style={styles.header}>{t('ImportAppDataHeader')}</Text>
        </View>
          <Text style={styles.paragraph}>{t('DecodedSettingsHeader')}</Text>
          <Text style={styles.paragraph}>{t('recipientNameLabel')}: {decodedSettings?.recipientName}</Text>
          <Text style={styles.paragraph}>{t('recipientNumberLabel')}: {decodedSettings?.recipientNumber}</Text>
          <Text style={styles.paragraph}>{t('Language')}: {decodedSettings?.language}</Text>
          <Text style={styles.paragraph}>{t('PaymentMethod')}: {decodedSettings?.paymentMethod}</Text>
          <View style={styles.buttonSpacing} >
            <CustomButton
              icon="import"
              label={t("ImportSettingBtn")}
              styleContainer={styles.button}
              styleLabel={styles.buttonText}
              onPress={handleImport}
            />
            <CustomButton
              icon="close"
              label={t("DecodedSettingsCancel")}
              styleContainer={[styles.button, styles.buttonDanger]}
              styleLabel={[styles.buttonText, styles.buttonTextDanger]}
              onPress={handleCancelImport}
            />
          </View>
      </View>
    );
  }
  else { 
    return (
      <View style={styles.importContainer}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={handleCloseImport}>
            <AntDesign name="close" size={(themeSettings.fontSize * 2)} color={themeSettings.mainColor} />
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={styles.header}>{t('ImportAppDataHeader')}</Text>
          </View>
        </View>
        <View style={styles.linkContainer}>
          <Text style={styles.paragraph}>{t('ImportAppDataInfo')}</Text>
          <TextInput
            style={styles.inputText}
            placeholder={t('ImportLinkPlaceholder')}
            value={inputLink}
            onChangeText={setInputLink}
          />
          <CustomButton
            icon="download"
            label={t("ImportLinkBtn")}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
            onPress={handlePasteImport}
          />
        </View>

        <View style={styles.cameraContainer}>
          <Text style={styles.paragraph}>{t('ImportAppDataCameraInfo')}</Text>
          <CustomButton
            icon="camera"
            label={t("OpenCameraApp")}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
            onPress={handleShowCamera}
          />
        </View>
      </View>
    );
  }
};