import { 
  StyleSheet,
  View
} from "react-native";
import { PaymentView } from "./PaymentView";
import CheckoutView from "./CheckoutView";
import {
  useState,
  useEffect,
  useContext
} from "react";
import { showSwishSettings } from "../../../services/handleSwish";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/ToastKatjing";
import { ScrollView } from "react-native-gesture-handler";
import React, { useRef } from "react";
import { CheckoutFooter } from "./CheckoutFooter";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Audio } from "expo-av";
import { SettingsContext } from "../../../context/SettingsContext";


export function Payment(props) {
  const { t } = useTranslation();
  const [cart, setCart] = useState([]);
  const [totalSum, setTotalSum] = useState(0);
  const [swishSetting, setSwishSetting] = useState({});
  const [showSwish, setShowSwish] = useState(false);
  const [roundUpActive, setRoundUpActive] = useState(false);

  const {
    itemList,
  } = useContext(SettingsContext);

  const scrollViewRef = useRef(null);

  useEffect(() => {
    resetCart();
  }, [itemList]);

  function setItemListToCart() {
    const newCart = itemList.map((item) => ({ ...item, amount: 0 }));
    updateCart(newCart);
  }

  function updateCart(newCart){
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




  // Called from Checkoutviews
  async function viewSwish() {
    const SwishSettings = await showSwishSettings();

    if (SwishSettings.length != 0 && SwishSettings != undefined) {
      setSwishSetting(SwishSettings);
    }
  }

  async function saveCartToStorage(cartToSave) {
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
      ToastKatjing(t("saveOneItem"));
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
    setItemListToCart();
    calculationTotalSum(0);
  }

  async function playSound() {
    const { sound } = await Audio.Sound.createAsync(
      require("../../../../assets/katjingSound.mp3")
    );
    setSound(sound);
    await sound.playAsync();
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
            recipientNumber: swishSetting.recipientNumber,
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
  }


  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView style={styles.container} ref={scrollViewRef}>
        <View style={styles.partsContainer}>
          <CheckoutView
            styles={styles.checkoutContainer}
            cart={cart}
            onPressRemoveOneItemToAmount={onPressRemoveOneItemToAmount}
            onPressAddOneItemToAmount={onPressAddOneItemToAmount}
            onPressAddItemOnce={onPressAddItemOnce}
            setCart={setCart}
          />
          <PaymentView
            styles={styles.paymentContainer}
            swishSetting={swishSetting}
            totalSum={totalSum}
            cart={cart}
            setCart={setCart}
            showSwish={showSwish}
            addTip={addTip}
            roundUpActive={roundUpActive}
          />
        </View>
      </ScrollView>
      <View style={styles.footerContainer}>
        <CheckoutFooter
          totalSum={totalSum}
          cart={cart}
          showSwish={showSwish}
          setShowSwish={setShowSwish}
          resetCart={resetCart}
          registration={registration}
          scrollViewRef={scrollViewRef}
          viewSwish={viewSwish}
        />
      </View>
    </View>
  );

}


const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  partsContainer: {
    flex: 1,
    flexDirection: "row",
    padding: 1,
  },
  checkoutContainer: {
    flex: 1,
    padding: 10,
    backgroundColor: "white",
  },
  paymentContainer: {
    flex: 1,
    padding: 10,
    backgroundColor: "blue",
  },
  headerPageText: {
    justifyContent: "center",
    fontSize: 25,
    backgroundColor: "#457F24",
    textAlign: "center",
    padding: 30,
    paddingBottom: 0,
  },
  footerContainer: {
    flexDirection: 'row',
    backgroundColor: "#457F24",
    paddingVertical: 10,
    height: 80,
  }
});
