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
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export function CheckoutFooter({
  totalSum,
  cart,
  showPaymentView,
  showPayment,
  resetCart,
  registration,
}) {
  const { t } = useTranslation();
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(footerStyle, themeSettings);

  // Compute isDueForPayment once and store in a state variable
  const isDueForPayment = cart.some(item => item.amount > 0);

  const insets = useSafeAreaInsets();


  return (
      <SafeAreaView style={[styles.footerContainer, { paddingBottom: insets.bottom }]}>
        <View style={styles.buttonContainer}>
        <CustomButton
          styleContainer={[styles.button, isDueForPayment ? {} : styles.buttonInactive]}
          styleLabel={[styles.buttonText, isDueForPayment ? {} : styles.buttonTextInactive]}
          onPress={() => {
            resetCart();
          }}
          label={t("paymentResetCart")}
        />
        </View>

      <Text style={styles.headerTotalSum}>
        {totalSum} {t("checkoutTotalSumValue")}
      </Text>

      <View style={styles.buttonContainer}>
      {isDueForPayment ? (
        <CustomButton
          styleContainer={styles.button}
          styleLabel={styles.buttonText}
          onPress={() => {
            if (showPaymentView) {
              registration();
            } else {
              showPayment();
            }
          }}
            label={showPaymentView ? t("paymentRegisterCart") : t("paymentShowPayment")}
          />
      ) : (
        <CustomButton
          styleContainer={[styles.button, styles.buttonInactive]}
          styleLabel={[styles.buttonText, styles.buttonTextInactive]}
          onPress={() => {
            ToastKatjing(t("errorRegister"));
          }}
          label={t("paymentShowPayment")}
        />
      )}
      </View>
      </SafeAreaView>
  );
}
// TODO: move to separate file and "inherit" from common styles
const footerStyle = (context) => ({
  footerContainer: {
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
