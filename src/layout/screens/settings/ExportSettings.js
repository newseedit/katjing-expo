import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Button, Share } from 'react-native';
import { encodeSettings, decodeSettings, Settings } from 'settings-jwt-lib';
import { SettingsContext } from '../../../context/SettingsContext';
import QRCode from 'react-native-qrcode-svg';
import { ThemeContext } from '../../../context/ThemeContext';
import ThemeService from '../../../services/ThemeService';
import { ExportSettingsStyle } from './ExportSettingsStyle';
import { useTranslation } from "react-i18next";
import CustomButton from '../../../components/CustomButton';
import * as Clipboard from 'expo-clipboard';


export const ExportSettings = () => {
  const { settings } = useContext(SettingsContext);
  
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(ExportSettingsStyle, themeSettings);

  const { t } = useTranslation();
   
  const [jwt, setJwt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [shareLink, setShareLink] = useState('');

  const token = encodeSettings(settings);
        const decoded = decodeSettings(token);
        console.log('Decoded settings:', decoded);
        console.log('Original settings:',token);

  useEffect(() => {
    const toBase64 = (str) => {
      if (typeof btoa === 'function') {
        return btoa(str);
      } else {
        // For Node.js or environments without btoa
        return Buffer.from(str, 'utf-8').toString('base64');
      }
    };
    const generateJwt = async () => {
      setLoading(true);
      try {
        const base64Jwt = toBase64(token);
        const link = `https://katjing.newseed.se/app/share-settings/#${base64Jwt}`;
        setJwt(token);
        setShareLink(link);
      } catch (e) {
        setJwt(null);
        setShareLink('');
      }
      setLoading(false);
    };
    generateJwt();
  }, [settings]);

  const handleShare = async () => {
    if (!shareLink) return;
    try {
      await Share.share({ message: shareLink });
    } catch (error) {
      console.error("Error sharing link:", error);
    }
  };

  const handleCopy = () => {
  Clipboard.setString(shareLink);
  alert(t("LinkCopiedAlert"));
};

  return (
    <View style={styles.exportContainer}>
      <Text style={styles.header}>
        {t('TransferAppDataHeader')}
        </Text>
          <View style={styles.qrContainer}>
            {jwt && <QRCode value={shareLink} size={350} />}
          </View>
          <View style={styles.shareButtonContainer}>
            <CustomButton
                icon={"share-alt"}
                label={t("TransferLinkBtn")}
                styleContainer={styles.button}
                styleLabel={styles.buttonText}
                onPress={() => {
                  handleShare();
                  handleCopy();
                }}
            />
          </View>
            <Text style={styles.paragraph}>
           {t('TransferAppDataInfo')}
          </Text>
      
    </View>
  );
};


