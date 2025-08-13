import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  Linking,
} from "react-native";
import { useTranslation } from "react-i18next";
import {
  useContext
} from "react";
import { ThemeContext } from "../../../context/ThemeContext";
import ThemeService from "../../../services/ThemeService";

export function SocialMediaView() {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(getStartedStyles, themeSettings);

  
  return (
    <View style={styles.socialMediaContainer}>
      <Text style={[styles.header, styles.socialMediaCenterText]}>{t("SocialMediaHeadline")}</Text>
      <Text style={[styles.paragraph, styles.socialMediaCenterText]}>{t("SocialMediaInformation")}</Text>
      <View style={styles.linkView}>
          <Pressable onPress={() => {Linking.openURL(t("SocialMediaFacebookUrl"));}}>
            <Image
              style={styles.socialMediaIcon}
              source={require("../../../assets/sm_facebook_icon.png")}
            />
          </Pressable>
          <Pressable onPress={() => {Linking.openURL(t("SocialMediaInstagramUrl"));}}>
            <Image
              style={styles.socialMediaIcon}
              source={require("../../../assets/sm_instagram_logo.png")}
            />
          </Pressable>
          <Pressable onPress={() => {Linking.openURL(t("SocialMediaTikTokUrl"));}}>
            <Image
              style={styles.socialMediaIcon}
              source={require("../../../assets/sm_tiktok_icon.png")}
            />
          </Pressable>
          <Pressable onPress={() => {Linking.openURL(t("SocialMediaYouTubeUrl"));}}>
            <Image
              style={styles.socialMediaIcon}
              source={require("../../../assets/sm_youtube_icon.png")}
            />
          </Pressable>
      </View>
    </View>
  );
}

const getStartedStyles = (context) => StyleSheet.create({
  socialMediaContainer: {
    flex: 1,
    margin: context.mediumSpacing,
    alignItems: "center",
    alignContent: "center",
  },
  socialMediaCenterText: {
    textAlign: "center",
  },
  linkView: {
    margin: context.mediumSpacing,
    alignContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  socialMediaIcon: {
    width: 50,
    height: 50,
    margin: context.mediumSpacing,
  },
});
