import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity,  Share } from 'react-native';
import { encodeSettings } from 'settings-jwt-lib';
import { SettingsContext } from '../../../context/SettingsContext';
import QRCode from 'react-native-qrcode-svg';
import { ThemeContext } from '../../../context/ThemeContext';
import ThemeService from '../../../services/ThemeService';
import { ExportSettingsStyle } from './ExportSettingsStyle';
import { useTranslation } from "react-i18next";
import CustomButton from '../../../components/CustomButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AntDesign } from "@expo/vector-icons";
import Constants from 'expo-constants';
import { encodeBase64 } from "../../../services/HelperService";
import { ToastKatjing } from '../../../services/ToastKatjing';


export const ExportSettings = () => {
  const { settings } = useContext(SettingsContext);
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(ExportSettingsStyle, themeSettings);

  const { t } = useTranslation();
  const [shareLink, setShareLink] = useState('');

  const JWT_SECRET = Constants.expoConfig?.extra?.JWT_SECRET;
  const navigation = useNavigation();

  useEffect(() => {
    const generateJwt = async () => {
      try {
        const token = encodeSettings(settings,JWT_SECRET);
        const base64Jwt = encodeBase64(token);
        const link = `https://katjing.newseed.se/app/share-settings/#${base64Jwt}`;
        setShareLink(link);
      } catch (e) {
        ToastKatjing(t('ExportLinkError'));
        setShareLink('');
      }
    };
    generateJwt();
  }, [settings]);

  const handleShare = async () => {
    if (!shareLink) return;
    try {
      await Share.share({ message: shareLink });
    } catch (e) {
      ToastKatjing(t('ExportShareError'));
      console.error("Error sharing link:", e);
    }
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
        {shareLink ?
        <TouchableOpacity onPress={handleShare}>
          <QRCode value={shareLink} size={350} />
        </TouchableOpacity>
        :
        <Text style={styles.paragraph}>{t('GeneratingLink')}</Text>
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
          }}
        />
      </View>
      <Text style={styles.paragraph}>
        {t('TransferAppDataInfo')}
      </Text>

    </View>
  );
};


