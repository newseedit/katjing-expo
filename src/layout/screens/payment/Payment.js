import { StatusBar, StyleSheet, TouchableOpacity, useWindowDimensions, Platform, View, Text } from "react-native";
import { PaymentView } from "./PaymentView";
import CheckoutView from "./CheckoutView";
import { useState, useCallback, useEffect } from "react";
import { getItems } from "../../../services/handleItems";
import { showSwishSettings } from "../../../services/handleSwish";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/ToastKatjing";
import { useFocusEffect } from "@react-navigation/core";
import { ScrollView } from "react-native-gesture-handler";
import React, { useRef } from "react";
import { CheckoutFooter } from "./CheckoutFooter";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Audio } from "expo-av";


export function Payment(props) {
  const { t } = useTranslation();
  const [cart, setCart] = useState([]);
  const [totalSum, setTotalSum] = useState([]);
  const [swishSetting, setSwishSetting] = useState([]);
  const [showSwish, setShowSwish] = useState(false);
  const [setSound] = useState();
  const [roundUpActive, setRoundUpActive] = useState(false);

  const scrollViewRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      async function viewItems() {
        const Items = await getItems(); // fresh item list without amounts

        // Load saved cart data from AsyncStorage
        const savedCartJSON = await AsyncStorage.getItem("CartData");
        const savedCart = savedCartJSON ? JSON.parse(savedCartJSON) : [];

        // Merge amounts from saved cart into fresh Items
        const mergedCart = Items.map((item) => {
          const savedItem = savedCart.find((i) => i.id === item.id);
          return savedItem ? { ...item, amount: savedItem.amount } : { ...item, amount: 0 };
        });

        setCart(mergedCart);
        calculationTotalSum(mergedCart);
      }
      viewItems();
      const getRoundUpActive = async () => {
        const roundUpActiveState = await AsyncStorage.getItem("roundUpActive");
        if (roundUpActiveState !== null) {
          setRoundUpActive(JSON.parse(roundUpActiveState));
        }
      };
      getRoundUpActive();
    }, [])
  );




  // Called from Checkoutviews
  async function viewSwish() {
    const SwishSettings = await showSwishSettings();

    if (SwishSettings.length != 0 && SwishSettings != undefined) {
      setSwishSetting(SwishSettings);
    }
  }

  async function saveCartToStorage(cartToSave) {
    try {
      await AsyncStorage.setItem("CartData", JSON.stringify(cartToSave));
    } catch (e) {
      console.error("Failed to save cart", e);
    }
  }

  function onPressAddOneItemToAmount(id) {
    const newAddedCart = getCartWithoutTip().map((Item) => {
      if (Item.id === id) {
        return { ...Item, amount: Item.amount + 1 };
      } else {
        return Item;
      }
    });
    setCart(newAddedCart);
    calculationTotalSum(newAddedCart);
    saveCartToStorage(newAddedCart);  // save updated cart
  }

  function onPressRemoveOneItemToAmount(id) {
    const newRemovedCart = getCartWithoutTip().map((Item) => {
      if (Item.id === id && Item.amount > 0) {
        return { ...Item, amount: Item.amount - 1 };
      } else {
        return Item;
      }
    });
    setCart(newRemovedCart);
    calculationTotalSum(newRemovedCart);
    saveCartToStorage(newRemovedCart);  // save updated cart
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
    const addedOneSum = [
      ...cart,
      { name: t('settingsRoundUpItem'), price: tipAmount, amount: 1, id: -1 }, // Use a negative ID for tips to differentiate them
    ];
    setCart(addedOneSum);
    calculationTotalSum(addedOneSum);
  }

  function getCartWithoutTip() {
    return cart.filter(item => item.id !== -1); // Remove the tip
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
    const Items = await getItems();
    const newCart = Items.map((Item) => ({ ...Item, amount: 0 }));
    setCart(newCart);
    calculationTotalSum(newCart);
    await AsyncStorage.removeItem("CartData"); // clear saved amounts too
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
  <>
    {cart.length === 0 ?
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" }}>
        <Text style={{ fontSize: 18, color: "gray" }}>{t("NoItemsAvailable")}</Text>
        <TouchableOpacity
          onPress={() => {
            props.navigation.navigate("Settings");
          }}
          style={{ marginTop: 20, padding: 10, backgroundColor: "#457F24", borderRadius: 5 }}
        >
          <Text style={{ color: "white", fontSize: 16 }}>{t("settingsHeader")}</Text>
        </TouchableOpacity>
        <StatusBar hidden={true} />
      </View>
      :
      <View style={{ flex: 1, backgroundColor: "white" }}>
        <ScrollView style={styles.container} ref={scrollViewRef}>
          <StatusBar hidden={true} />
          <View style={styles.partsContainer}>
            <CheckoutView
              cart={cart}
              onPressRemoveOneItemToAmount={onPressRemoveOneItemToAmount}
              onPressAddOneItemToAmount={onPressAddOneItemToAmount}
              onPressAddItemOnce={onPressAddItemOnce}
              setCart={setCart}
            />
            <PaymentView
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
    }
  </>
);

}


const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white'
    , flex: 1,
  },
  partsContainer: {
    flex: 1,
    flexDirection: "row",
    padding: 1,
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
