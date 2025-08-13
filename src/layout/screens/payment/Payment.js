import {
  Platform,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  useWindowDimensions,
  SafeAreaView,
} from "react-native";
import { PaymentView } from "./PaymentView";
import CheckoutView from "./CheckoutView";
import {
  useState,
  useEffect,
  useContext,
  useMemo,
} from "react";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/ToastKatjing";
import { ScrollView } from "react-native-gesture-handler";
import React, { useRef } from "react";
import { CheckoutFooter } from "./CheckoutFooter";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SettingsContext } from "../../../context/SettingsContext";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import katjingsound from "../../../assets/tunes/katjing.mp3";
import { useAudioPlayer } from 'expo-audio';


export function Payment(props) {
  const { t } = useTranslation();
  const [cart, setCart] = useState([]);
  const [totalSum, setTotalSum] = useState(0);
  const [showPaymentView, setShowPaymentView] = useState(false);
  const [paymentViewY, setPaymentViewY] = useState(0);

  const {
    itemList,
    recipientNumber,
  } = useContext(SettingsContext);

  /**
   * OK - so there is a problem with handling landscape changes and it takes
   * a lot of code to do it without remounting the component and keeping it
   * efficient. I'd would have loved this to be part of the context but it is
   * too slow.
   */

  const { width, height } = useWindowDimensions();
  const { themeSettings } = useContext(ThemeContext);
  const [vw, setVw] = useState(width);
  const [vh, setVh] = useState(height);
  const [themeSettingsState, setThemeSettingsState] = useState(themeSettings);

  const landscape = ThemeService.isLandscape(vw, vh);

  const styles = useMemo(() => {
    const newThemeSettingsState = {
      ...themeSettingsState,
      layoutDirection: landscape ? "row" : "column",
      landscape,
    }
    setThemeSettingsState(newThemeSettingsState);
    return ThemeService.getStyle(paymentStyles, newThemeSettingsState);
  }, [themeSettings, landscape, vw, vh]);

  const scrollViewRef = useRef(null);

  useEffect(() => {
    resetCart();
  }, [itemList]);

  // since we need to scroll after a layout change we do the animation in a useEffect
  useEffect(() => {
    if (showPaymentView) {
      requestAnimationFrame(() => {
        scrollViewRef.current?.scrollTo({ y: paymentViewY + 20, animated: true });
      });
    }
  }, [showPaymentView, paymentViewY]);

  function setItemListToCart() {
    const newCart = itemList.map((item) => ({ ...item, amount: 0 }));
    updateCart(newCart);
  }

  function updateCart(newCart) {
    setCart(newCart);
    calculationTotalSum(newCart);
  }

  function getCartWithoutTip() {
    return cart.filter(item => item.id !== -1); // Remove the tip
  }


  function onPressAddOneItemToAmount(id) {
    const newCart = getCartWithoutTip().map((Item) => {
      if (Item.id === id) {
        return { ...Item, amount: Item.amount + 1 };
      } else {
        return Item;
      }
    });
    updateCart(newCart);
  }

  function onPressRemoveOneItemToAmount(id) {
    const newCart = getCartWithoutTip().map((Item) => {
      if (Item.id === id && Item.amount > 0) {
        return { ...Item, amount: Item.amount - 1 };
      } else {
        return Item;
      }
    });
    updateCart(newCart);
  }





  function onPressAddItemOnce(oneName, onePrice) {
    if (!oneName.length) {
      oneName = t("oneItemNoName");
    }
    if (onePrice != "") {
      //Varan läggs till i varukorgen om den har värde på namn och pris.
      const addedOneSum = [
        ...getCartWithoutTip(),
        { name: oneName, price: onePrice, amount: 1, id: cart.length + 1 },
      ];
      setCart(addedOneSum);
      calculationTotalSum(addedOneSum);
    } else {
      ToastKatjing(t("errorSaved"));
    }
  }

  function addTip(tipAmount) {
    const newCart = [
      ...cart,
      { name: t('settingsRoundUpItem'), price: tipAmount, amount: 1, id: -1 }, // Use a negative ID for tips to differentiate them
    ];
    updateCart(newCart);
  }

  function calculationTotalSum(newPayment) {
    const itemCosts = newPayment.map((Item) => {
      if (Item.amount > 0) {
        return Item.amount * +Item.price;
      } else {
        return 0;
      }
    });
    const initialValue = 0;
    const totalSum = itemCosts.reduce(
      (accumulatior, currentValue) => accumulatior + currentValue,
      initialValue
    );
    setTotalSum(totalSum);
  }

  async function resetCart() {
    setShowPaymentView(false);
    setItemListToCart();
    calculationTotalSum(0);
  }

  async function playSound() {
    // TODO: Fix audio player, this doesnt seem to work?
    /*
    let audioplayer = useAudioPlayer(katjingsound);
    if (audioplayer) {
      audioplayer.seekTo(0);
      audioplayer.play();
    }
    */
  }

  function registration() {
    const saveAllInfo = async () => {
      const localData =
        JSON.parse(await AsyncStorage.getItem("PaymentLog")) || [];
      const date = new Date().toLocaleString();
      let buyCart = [];
      cart.map((item) => {
        if (item.amount > 0) {
          buyCart.push(item);
        }
      });
      try {
        if (buyCart.length === 0) {
          console.log("Nothing to be registered");
        } else {
          localData.push({
            cart: buyCart,
            totalSum: totalSum,
            recipientNumber: recipientNumber,
            date: date,
          });
          const jsonValue = JSON.stringify(localData);
          await AsyncStorage.setItem("PaymentLog", jsonValue);
          resetCart();
          playSound();
          ToastKatjing(t("checkoutSaveSuccess"));
        }
      } catch (e) {
        ToastKatjing(t("checkoutSaveFailed"));
        console.log("PaymentLog Failed:", e);
      }
    };
    saveAllInfo();
    resetCart();
    setShowPaymentView(false);
  }

  function showPayment() {
    setShowPaymentView(true);
  }

  return (
    <View
      style={[styles.container]}
      key={landscape ? "land" : "port"} // tvingar remount vid byte
      onLayout={e => {
        const { width: w, height: h } = e.nativeEvent.layout;
        setVw(w); setVh(h);
      }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[styles.container]}
      >
          <ScrollView
            style={styles.pageContainer}
            keyboardShouldPersistTaps='handled'
            contentContainerStyle={{ paddingBottom: 64 }} // Add extra space at the end
            ref={scrollViewRef}
          >
        <SafeAreaView style={styles.container}>
            <View style={styles.partsContainer}>
              <View
                style={styles.paymentContainer}>
                <CheckoutView
                  styles={styles.checkoutContainer}
                  cart={cart}
                  onPressRemoveOneItemToAmount={onPressRemoveOneItemToAmount}
                  onPressAddOneItemToAmount={onPressAddOneItemToAmount}
                  onPressAddItemOnce={onPressAddItemOnce}
                  setCart={setCart}
                />
              </View>
              <View
                style={styles.paymentContainer}
                onLayout={(event) => {
                  const { y } = event.nativeEvent.layout;
                  setPaymentViewY(y);
                }}
              >
                <PaymentView
                  styles={styles.paymentContainer}
                  totalSum={totalSum}
                  cart={cart}
                  setCart={setCart}
                  showPaymentView={showPaymentView}
                  addTip={addTip}
                />
              </View>
            </View>
        </SafeAreaView>
          </ScrollView>
      </KeyboardAvoidingView>
      <View style={styles.footerContainer}>
        <CheckoutFooter
          totalSum={totalSum}
          cart={cart}
          showPaymentView={showPaymentView}
          showPayment={showPayment}
          resetCart={resetCart}
          registration={registration}
        />
      </View>
    </View>
  );

}


const paymentStyles = (context) => StyleSheet.create({
  partsContainer: {
    flex: 1,
    flexDirection: context.layoutDirection,
  },
  checkoutContainer: {
    flex: 1,
  },
  paymentContainer: {
    flex: 1,
  },
  footerContainer: {
    flexDirection: 'row',
    backgroundColor: context.backgroundColorComplementary,
  }
});
