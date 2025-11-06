import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TextInput, Alert, StyleSheet } from 'react-native';
import { decodeSettings } from 'settings-jwt-lib';
import { SettingsContext } from '../../../context/SettingsContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ThemeContext } from '../../../context/ThemeContext';
import ThemeService from '../../../services/ThemeService';
import { ImportSettingsStyle } from './ImportSettingsStyle';
import { useTranslation } from "react-i18next";
import CustomButton from '../../../components/CustomButton';
import { CameraView, useCameraPermissions } from 'expo-camera';

export const ImportSettings = () => {
  const [inputLink, setInputLink] = useState('');
  const [jwt, setJwt] = useState('');
  const [decoded, setDecoded] = useState(null);
  const [error, setError] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [scanned, setScanned] = useState(false);

  const { setSettings } = useContext(SettingsContext);
  const navigation = useNavigation();
  const route = useRoute();

  const [permission, requestPermission] = useCameraPermissions();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(ImportSettingsStyle, themeSettings);
  const { t } = useTranslation();

  // Request camera permission
  useEffect(() => {
    if (!permission || !permission.granted) {
      requestPermission();
    }
  }, []);

  // Check for deep link JWT on mount
  useEffect(() => {
    const url = route?.params?.initialUrl || '';
    const match = url.match(/#(.+)$/);
    if (match) {
      try {
        const base64Jwt = match[1];
        const jwtString = typeof atob === 'function'
          ? atob(base64Jwt)
          : Buffer.from(base64Jwt, 'base64').toString('utf-8');
        setJwt(jwtString);
      } catch (e) {
        setError('Could not decode the link.');
      }
    }
  }, [route]);

  // Decode JWT if present
  useEffect(() => {
    if (jwt) {
      const settings = decodeSettings(jwt);
      if (settings) {
        setDecoded(settings);
        setError('');
      } else {
        setDecoded(null);
        setError('Invalid settings link. Could not import.');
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
            navigation.navigate('Settings');
          }
        }
      ]
    );
  };

  // Paste/import from input
  const handlePasteImport = () => {
    const match = inputLink.match(/#(.+)$/);
    if (match) {
      try {
        const base64Jwt = match[1];
        const jwtString = typeof atob === 'function'
          ? atob(base64Jwt)
          : Buffer.from(base64Jwt, 'base64').toString('utf-8');
        setJwt(jwtString);
      } catch (e) {
        setError('Could not decode the link.');
      }
    } else {
      setError('No valid settings link found.');
    }
  };

  // Handle QR code scanned
  const handleBarcodeScanned = ({ data }) => {
    if (scanned) return;
    setScanned(true);
    setShowCamera(false);

    try {
      const match = data.match(/#(.+)$/);
      if (match) {
        const base64Jwt = match[1];
        const jwtString = typeof atob === 'function'
          ? atob(base64Jwt)
          : Buffer.from(base64Jwt, 'base64').toString('utf-8');
        setJwt(jwtString);

        const settings = decodeSettings(jwtString);
        if (settings) {
          setSettings(settings);
          navigation.goBack(); // 👈 Go back automatically
        } else {
          setError('Invalid QR code.');
        }
      } else {
        setError('No valid settings found in QR code.');
      }
    } catch (e) {
      setError('Failed to decode QR code.');
    }
  };

  // Show fullscreen camera
  if (showCamera) {
    return (
      <View style={StyleSheet.absoluteFill}>
        {!permission || !permission.granted ? (
          <View style={styles.importContainer}>
            <Text>Requesting camera permission...</Text>
            <CustomButton
              icon="check"
              label="Allow Camera"
              onPress={requestPermission}
            />
          </View>
        ) : (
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
              />
            </View>
          </>
        )}
      </View>
    );
  }

  // View Mode 1: No JWT
  if (!jwt) {
    return (
      <View style={styles.importContainer}>
        <Text style={styles.header}>{t('ImportAppDataHeader')}</Text>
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
            onPress={() => {
              setScanned(false);
              setShowCamera(true);
            }}
          />
        </View>
      </View>
    );
  }

  // View Mode 2: JWT Present
  return (
    <View style={styles.importContainer}>
      <Text style={styles.header}>{t('ImportAppDataHeader')}</Text>
      {error ? (
        <Text style={styles.error}>{error}</Text>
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
        </>
      )}
    </View>
  );
};
