import React from 'react';
import { View, TouchableOpacity, Text, useWindowDimensions } from 'react-native';
import { styles } from './checkoutViewStyle';
import { ToastKatjing } from '../../../services/Toast';
import { useTranslation } from 'react-i18next';


export function CheckoutFooter({
  totalSum,
  cart,
  showSwish,
  setShowSwish,
  resetCart,
  registration,
  scrollViewRef,
  t,
  checkDimension,
}) {
  
  return (
    <View style={styles({ checkDimension }).newCustumerBtnView}>
      <TouchableOpacity
        style={styles({ checkDimension }).newCustumerBtnViewBtn}
        onPress={() => {
          resetCart();
          setShowSwish(false);
        }}
      >
        <Text style={styles({ checkDimension }).newCustumerBtnViewText}>
          {t("swishViewNewCustumerText")}
        </Text>
      </TouchableOpacity>

      <Text style={styles({ checkDimension }).headerTotalSum}>
        {totalSum} {t("checkoutTotalSumValue")}
      </Text>

      {cart?.some((item) => item.amount > 0) ? (
        <TouchableOpacity style={styles({ checkDimension }).newCustumerBtnViewBtn}>
          {showSwish ? (
            <Text
              style={styles({ checkDimension }).newCustumerBtnViewText}
              onPress={() => {
                resetCart();
                setShowSwish(false);
                registration();
              }}
            >
              {t("swishViewRegBuyText")}
            </Text>
          ) : (
            <Text
              style={styles({ checkDimension }).newCustumerBtnViewText}
              onPress={() => {
                scrollViewRef.current?.scrollTo({ y: 0, animated: true });
                setShowSwish(true);
                // You can call viewSwish if needed here, or pass it down as prop
              }}
            >
              {t("showQRcodetext")}
            </Text>
          )}
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles({ checkDimension }).newCustumerBtnViewBtn}>
          <Text
            style={styles({ checkDimension }).newCustumerBtnViewText}
            onPress={() => {
              ToastKatjing(t("errorRegister"));
              setShowSwish(false);
            }}
          >
            {t("showQRcodetext")}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
