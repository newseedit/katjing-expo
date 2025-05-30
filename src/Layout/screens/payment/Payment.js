import { StatusBar, StyleSheet, View,} from "react-native";
import { Header } from "../../../components/Header";
import { PaymentView } from "./PaymentView";
import CheckoutView from "./CheckoutView";
import { useState, useCallback } from "react";
import { showItems } from "../../../services/handleItems";
import { showSwishSettings } from "../../../services/handleSwish";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/Toast";
import { useFocusEffect } from "@react-navigation/core";
import { ScrollView } from "react-native-gesture-handler";
import React, { useRef } from "react";

export function Payment(props) {
  const { t } = useTranslation();
  const [cart, setCart] = useState([]);
  const [totalSum, setTotalSum] = useState([]);
  const [swishSetting, setSwishSetting] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showSwish, setShowSwish] = useState(false);

  const scrollViewRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      //SwishQrCode (number, amount, message)

      async function viewItems() {
        const Items = await showItems();
        setCart(
          Items.map((Item, index) => {
            return { ...Item, amount: 0 };
          })
        );
      }
      viewItems();
      setTotalSum(0);
    }, [])
  );

  console.log ("show Modal", showModal);
  // Called from Checkoutview
  async function viewSwish() {
    const SwishSettings = await showSwishSettings();

    if (SwishSettings.length != 0 && SwishSettings != undefined) {
        setSwishSetting(SwishSettings);
    } 
  }

  function onPressRemoveOneItemToAmount(id) {
    const newRemovedCart = cart.map((Item) => {
      if (Item.id === id && Item.amount > 0) {
        return { ...Item, amount: Item.amount - 1 };
      } else {
        return Item;
      }
    });
    setCart(newRemovedCart);
    calculationTotalSum(newRemovedCart);
  }

  function onPressAddOneItemToAmount(id) {
    const newAddedCart = cart.map((Item) => {
      if (Item.id === id) {
        return { ...Item, amount: Item.amount + 1 };
      } else {
        return Item;
      }
    });
    setCart(newAddedCart);
    calculationTotalSum(newAddedCart);
  }

  function onPressAddItemOnce(oneName, onePrice) {
    if (!oneName.length) {
      oneName = t("oneItemNoName");
    }
    if (onePrice != "") {
      //Varan läggs till i varukorgen om den har värde på namn och pris.
      const addedOneSum = [
        ...cart,
        { name: oneName, price: onePrice, amount: 1, id: cart.length + 1 },
      ];
      setCart(addedOneSum);
      calculationTotalSum(addedOneSum);
      console.log("hey", cart);
      ToastKatjing(t("saveOneItem"));
    } else {
      ToastKatjing(t("errorSaved"));
    }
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

    console.log("Total Sum", swishSetting);
  return (
    <View style={{ flex: 1, height: "100%"}}>
    <ScrollView style={styles.container} ref={scrollViewRef}>
      <StatusBar hidden={true}/>
      <View style={styles.partsContainer}>
        <CheckoutView
          totalSum={totalSum}
          cart={cart}
          onPressRemoveOneItemToAmount={onPressRemoveOneItemToAmount}
          onPressAddOneItemToAmount={onPressAddOneItemToAmount}
          onPressAddItemOnce={onPressAddItemOnce}
          setCart={setCart}
          swishSetting={swishSetting}
          calculationTotalSum={calculationTotalSum}
          showSwish={showSwish}
          setShowSwish={setShowSwish}
          viewSwish={viewSwish}
          scrollViewRef={scrollViewRef}
        />
        <PaymentView
          swishSetting={swishSetting}
          totalSum={totalSum}
          cart={cart}
          setCart={setCart}
          showSwish={showSwish}
        />
    
      </View>
    </ScrollView>
      <View style={styles.footerContainer}>

    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:'white'
  },
  partsContainer: {
    flex: 1,
    flexDirection: "row",
    padding: 5,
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
    marginTop: "5%"
  }
});
