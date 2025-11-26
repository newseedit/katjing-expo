import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity,  Share } from 'react-native';
import { encodeSettings, decodeSettings, Settings } from 'settings-jwt-lib';
import { SettingsContext } from '../../../context/SettingsContext';
import QRCode from 'react-native-qrcode-svg';
import { ThemeContext } from '../../../context/ThemeContext';
import ThemeService from '../../../services/ThemeService';
import { ExportSettingsStyle } from './ExportSettingsStyle';
import { useTranslation } from "react-i18next";
import CustomButton from '../../../components/CustomButton';
import * as Clipboard from 'expo-clipboard';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AntDesign } from "@expo/vector-icons";


export const ExportSettings = () => {
  const { settings } = useContext(SettingsContext);

  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(ExportSettingsStyle, themeSettings);

  const { t } = useTranslation();
  const [jwt, setJwt] = useState(null);
  const [shareLink, setShareLink] = useState('');

  const token = encodeSettings(settings);
  const navigation = useNavigation();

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
      try {
        const base64Jwt = toBase64(token);
        const link = `https://katjing.newseed.se/app/share-settings/#${base64Jwt}`;
        setJwt(token);
        setShareLink(link);
      } catch (e) {
        setJwt(null);
        setShareLink('');
      }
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
    Clipboard.setStringAsync(shareLink);
  };

  return (
    <View style={styles.exportContainer}>
      <View style={styles.headerContainer}>
       <TouchableOpacity onPress= {() => navigation.navigate('Settings')}>
          <AntDesign name="close" size={(themeSettings.fontSize*2)} color={themeSettings.mainColor} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.header}>{t('TransferAppDataHeader')}</Text>
        </View>
      </View>
      <View style={styles.qrContainer}>
        {jwt &&
          <TouchableOpacity onPress={handleShare}>
            <QRCode value={shareLink} size={350} />
          </TouchableOpacity>
        }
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


