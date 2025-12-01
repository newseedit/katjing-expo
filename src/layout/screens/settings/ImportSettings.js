import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { decodeSettings } from 'settings-jwt-lib';
import { Buffer } from 'buffer';
import { SettingsContext } from '../../../context/SettingsContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ThemeContext } from '../../../context/ThemeContext';
import ThemeService from '../../../services/ThemeService';
import { ImportSettingsStyle } from './ImportSettingsStyle';
import { useTranslation } from "react-i18next";
import CustomButton from '../../../components/CustomButton';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { AntDesign } from "@expo/vector-icons";
import { decode as atob } from 'base-64';


export const ImportSettings = ({ forcedJwt = null, onClose = null }) => {
  const [inputLink, setInputLink] = useState('');
  const [jwt, setJwt] = useState('');
  const [decoded, setDecoded] = useState(null);
  const [error, setError] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [showLinkImport, setShowLinkImport] = useState(false);
  const route = useRoute();

  const { setSettings } = useContext(SettingsContext);
  const navigation = useNavigation();

  const [permission, requestPermission] = useCameraPermissions();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(ImportSettingsStyle, themeSettings);
  const { t } = useTranslation();

  const jwtParam = forcedJwt || null;


  const extractAndDecodeJwt = (input, setJwt, setError) => {
    const match = input.match(/#(.+)$/);
    if (match) {
      try {
        const base64Jwt = match[1];
        const jwtString = typeof atob === 'function'
          ? atob(base64Jwt)
          : Buffer.from(base64Jwt, 'base64').toString('utf-8');
        setJwt(jwtString);
        return jwtString;
      } catch (e) {
        setError('Could not decode the link.');
        return null;
      }
    } else {
      setError('No valid settings link found.');
      return null;
    }
  };

  // check the deep link param on mount
  useEffect(() => {
    console.log('Route params on mount:', forcedJwt);
    if (jwtParam) {
      console.log('Deep link JWT detected:', jwtParam);
      const jwtString = extractAndDecodeJwt(jwtParam, setJwt, setError);
      console.log('Extracted JWT:', jwtString);
      if (jwtString) {
        setShowLinkImport(true);
      }
    }
  }, [jwtParam]);
  // Decode JWT if present
  useEffect(() => {
    if (jwt) {
      try {
        const settings = decodeSettings(jwt);
        if (settings) {
          setDecoded(settings);
        } else {
          setError(t('InvalidImportError'));
        }
      } catch (e) {
        console.error('Failed to decode settings:', e);
        setError(t('InvalidImportError'));
        setDecoded(null);
      }
    }
  }, [jwt]);

  // Import settings handler
  const handleImport = () => {
    if (!decoded) return;
    Alert.alert(
      t('ImportAppDataHeader'),
      t('DecodedSettingsInfo'),
      [
        { text: t('DecodedSettingsCancel'), style: "cancel" },
        {
          text: t('DecodedSettingsImport'),
          style: "destructive",
          onPress: () => {
            setSettings(decoded);
            setShowLinkImport(false);
            navigation.navigate('Settings');
          }
        }
      ]
    );
  };

  // Cancel forced import
  const handleCancelForcedImport = () => {
    setShowLinkImport(false);
    navigation.navigate('Settings');
  };

  // Paste/import from input
  const handlePasteImport = () => {
    extractAndDecodeJwt(inputLink, setJwt, setError);
  };

  // Handle QR code scanned
  const handleBarcodeScanned = ({ data }) => {
    if (scanned) return;
    setScanned(true);
    setShowCamera(false);

    const jwtString = extractAndDecodeJwt(data, setJwt, setError);
    if (jwtString) {
      const settings = decodeSettings(jwtString);
      if (settings) {
        setDecoded(settings);
      } else {
        setError(t('InvalidQRScanError'));
      }
    }
  };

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
  // Forced import modal overlay
  if (showLinkImport && jwt) {
    return (

      <View style={styles.importContainer}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <AntDesign name="close" size={(themeSettings.fontSize * 2)} color={themeSettings.mainColor} />
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={styles.header}>{t('ImportAppDataHeader')}</Text>
          </View>
        </View>
        {error ? (
          <>
            <Text style={styles.error}>{t('InvalidImportError')}</Text>
            <CustomButton
              icon="close"
              label={t("DecodedSettingsCancel")}
              styleContainer={styles.button}
              styleLabel={styles.buttonText}
              onPress={handleCancelForcedImport}
            />
          </>
        ) : (
          <>
            <Text style={styles.paragraph}>{t('DecodedSettingsHeader')}</Text>
            <Text style={styles.paragraph}>{t('Recipient')}: {decoded?.recipientName}</Text>
            <Text style={styles.paragraph}>{t('Number')}: {decoded?.recipientNumber}</Text>
            <Text style={styles.paragraph}>{t('Language')}: {decoded?.language}</Text>
            <Text style={styles.paragraph}>{t('PaymentMethod')}: {decoded?.paymentMethod}</Text>
            <CustomButton
              icon="import"
              label={t("ImportSettingBtn")}
              styleContainer={styles.button}
              styleLabel={styles.buttonText}
              onPress={handleImport}
            />
            <CustomButton
              icon={'close'}
              label={t('childLockCancelBtn')}
              styleContainer={[styles.button, styles.buttonDanger]}
              styleLabel={[styles.buttonText, styles.buttonTextDanger]}
              onPress={() => {
                navigation.navigate('Settings');
              }}
            />
          </>
        )}
      </View>

    );
  }
  if (!jwt) {
    return (
      <View style={styles.importContainer}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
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
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>

        <View style={styles.cameraContainer}>
          <Text style={styles.paragraph}>{t('ImportAppDataCameraInfo')}</Text>
          <CustomButton
            icon="camera"
            label={t("OpenCameraApp")}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
            onPress={async () => {
              setScanned(false);
              const { granted } = await requestPermission();
              if (granted) {
                setShowCamera(true);
              } else {
                setError(t('CameraPermissionDenied'));
              }
            }}
          />
        </View>
      </View>
    );
  }
  return (
    <View style={styles.importContainer}>
      <View style={styles.headerText}>
        <Text style={styles.header}>{t('ImportAppDataHeader')}</Text>
      </View>
      {error ? (
        <>
          <Text style={styles.error}>{error}</Text>
          <CustomButton
            icon="close"
            label={t("DecodedSettingsCancel")}
            styleContainer={styles.button}
            styleLabel={styles.buttonText}
            onPress={handleCancelForcedImport}
          />
        </>
      ) : (
        <>
          <Text style={styles.paragraph}>{t('DecodedSettingsHeader')}</Text>
          <Text style={styles.paragraph}>{t('recipientNameLabel')}: {decoded?.recipientName}</Text>
          <Text style={styles.paragraph}>{t('recipientNumberLabel')}: {decoded?.recipientNumber}</Text>
          <Text style={styles.paragraph}>{t('Language')}: {decoded?.language}</Text>
          <Text style={styles.paragraph}>{t('PaymentMethod')}: {decoded?.paymentMethod}</Text>
          <View style={styles.buttonContainer} >
            <CustomButton
              icon="import"
              label={t("ImportSettingBtn")}
              styleContainer={styles.button}
              styleLabel={styles.buttonText}
              onPress={handleImport}
            />
            <CustomButton
              icon={'close'}
              label={t('childLockCancelBtn')}
              styleContainer={[styles.button, styles.buttonDanger]}
              styleLabel={[styles.buttonText, styles.buttonTextDanger]}
              onPress={() => {
                navigation.navigate('Settings');
              }}
            />
          </View>
        </>
      )}
    </View>
  );
};