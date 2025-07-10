import { View, TouchableOpacity, Text, useWindowDimensions } from 'react-native';
import { ToastKatjing } from '../../../services/Toast';
import { useTranslation } from 'react-i18next';
import React, { useState, useCallback, useContext, useEffect } from "react";
import { SwishContext } from '../settings/swishContext';


export function CheckoutFooter({
  totalSum,
  cart,
  showSwish,
  setShowSwish,
  resetCart,
  registration,
  scrollViewRef,
  t,
  viewSwish
}) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { swishNumber, swishName } = useContext(SwishContext);


  return (
    <View style={styles({ checkDimension }).FooterContainer}>
      <TouchableOpacity
        style={styles({ checkDimension }).ButtonFooter}
        onPress={() => {
          resetCart();
          setShowSwish(false);
        }}
      >
        <Text style={styles({ checkDimension }).ButtonFooterText}>
          {t("swishViewNewCustumerText")}
        </Text>
      </TouchableOpacity>

      <Text style={styles({ checkDimension }).headerTotalSum}>
        {totalSum} {t("checkoutTotalSumValue")}
      </Text>

      {cart?.some((item) => item.amount > 0) ? (
        <TouchableOpacity
          style={styles({ checkDimension }).ButtonFooter}
          onPress={() => {
            const swishNumberMissing = swishNumber === '' || !swishNumber;
            const swishNameMissing = swishName === '' || !swishName;
                          // Final registration phase
              if (swishNumberMissing || swishNameMissing) {
                ToastKatjing(t("swishMissingInfo")); // 
                return;
              }

            if (showSwish) {


              resetCart();
              setShowSwish(false);
              registration();
            } else {
              // Show QR and swish info
              scrollViewRef.current?.scrollTo({ y: 0, animated: true });
              setShowSwish(true);
              viewSwish();
            }
          }}
        >
          <Text style={styles({ checkDimension }).ButtonFooterText}>
            {showSwish ? t("swishViewRegBuyText") : t("showQRcodetext")}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles({ checkDimension }).ButtonFooter}
          onPress={() => {
            ToastKatjing(t("errorRegister"));
            setShowSwish(false);
          }}
        >
          <Text style={styles({ checkDimension }).ButtonFooterText}>
            {t("showQRcodetext")}
          </Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

const styles = ({ checkDimension }) => ({
  FooterContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  ButtonFooter: {
    width: '20%',
    height: checkDimension ? 50 : 40,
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
  ButtonFooterText: {
    color: 'black',
    fontSize: checkDimension ? 18 : 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerTotalSum: {
    fontSize: checkDimension ? 30 : 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
