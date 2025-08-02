import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';
import { ToastKatjing } from '../../../services/ToastKatjing';
import { useTranslation } from 'react-i18next';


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


  return (
    <View style={styles.footerContainer}>
      <TouchableOpacity
        style={styles.buttonFooter}
        onPress={() => {
          resetCart();
          setShowPaymentView(false);
        }}
      >
        <Text style={styles.buttonFooterText}>
          {t("swishViewNewCustumerText")}
        </Text>
      </TouchableOpacity>

      <Text style={styles.headerTotalSum}>
        {totalSum} {t("checkoutTotalSumValue")}
      </Text>

      {cart?.some((item) => item.amount > 0) ? (
        <TouchableOpacity
          style={styles.buttonFooter}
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
        >
          <Text style={styles.buttonFooterText}>
            {showPaymentView ? t("swishViewRegBuyText") : t("showQRcodetext")}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.buttonFooter}
          onPress={() => {
            ToastKatjing(t("errorRegister"));
            setShowPaymentView(false);
          }}
        >
          <Text style={styles.buttonFooterText}>
            {t("showQRcodetext")}
          </Text>
        </TouchableOpacity>
      )}

    </View>
  );
}
// TODO: move to separate file and "inherit" from common styles
const styles = StyleSheet.create({
  footerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  buttonFooter: {
    width: '20%',
    height:  50,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    marginRight: 100,
    marginLeft: 100,

  },
  buttonFooterText: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerTotalSum: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
