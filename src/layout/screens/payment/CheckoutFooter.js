import React, {
  useContext
} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
} from 'react-native';
import { ToastKatjing } from '../../../services/ToastKatjing';
import { useTranslation } from 'react-i18next';
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import CustomButton from "../../../components/CustomButton";


export function CheckoutFooter({
  totalSum,
  cart,
  showPaymentView,
  setShowPaymentView,
  resetCart,
  registration,
  scrollViewRef,
}) {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(footerStyle, themeSettings);


  return (
      <SafeAreaView style={styles.footerContainer}>
        <View style={styles.buttonContainer}>
        <CustomButton
          styleContainer={styles.button}
          styleLabel={styles.buttonText}
          onPress={() => {
            resetCart();
            setShowPaymentView(false);
          }}
          label={t("swishViewNewCustumerText")}
        />
        </View>

      <Text style={styles.headerTotalSum}>
        {totalSum} {t("checkoutTotalSumValue")}
      </Text>

      <View style={styles.buttonContainer}>
      {cart?.some((item) => item.amount > 0) ? (
        <CustomButton
          styleContainer={styles.button}
          styleLabel={styles.buttonText}
          onPress={() => {
            if (showPaymentView) {
              resetCart();
              setShowPaymentView(false);
              registration();
            } else {
              // Show QR and swish info
              scrollViewRef.current?.scrollTo({ y: 0, animated: true });
              setShowPaymentView(true);
            }
          }}
            label={showPaymentView ? t("swishViewRegBuyText") : t("showQRcodetext")}
          />
      ) : (
        <CustomButton
          styleContainer={styles.button}
          styleLabel={styles.buttonText}
          onPress={() => {
            ToastKatjing(t("errorRegister"));
            setShowPaymentView(false);
          }}
          label={t("showQRcodetext")}
        />
      )}
      </View>
      </SafeAreaView>
  );
}
// TODO: move to separate file and "inherit" from common styles
const footerStyle = (context) => ({
  footerContainer: {
    backgroundColor: context.backgroundColorComplementary,
    marginTop: context.smallSpacing,
    marginLeft: context.smallSpacing,
    marginRight: context.smallSpacing,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buttonFooter: {
  },
  buttonFooterText: {
  },
  headerTotalSum: {
    fontSize: context.headerFontSize,
    fontWeight: 'bold',
    color: context.textColor,
  },
});
