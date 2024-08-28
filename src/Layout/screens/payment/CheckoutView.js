import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView
} from "react-native";
import { useFocusEffect } from "@react-navigation/core";
import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { ToastKatjing } from "../../../services/Toast";
import { Audio } from "expo-av";
import AsyncStorage from "@react-native-async-storage/async-storage";
import c4 from "../../../../assets/tunes/c4.mp3";
import d4 from "../../../../assets/tunes/d4.mp3";
import e4 from "../../../../assets/tunes/e4.mp3";
import f4 from "../../../../assets/tunes/f4.mp3";
import g4 from "../../../../assets/tunes/g4.mp3";
import a4 from "../../../../assets/tunes/a4.mp3";
import b4 from "../../../../assets/tunes/b4.mp3";
import c5 from "../../../../assets/tunes/c5.mp3";
import { AntDesign } from "@expo/vector-icons";
import { ScrollView } from "react-native-gesture-handler";
import { showItems } from "../../../services/handleItems";
import { styles } from "./checkoutViewStyle";
// Create a file "local.properties" and add the line below for a succesfull build in android
// sdk.dir = /Users/subhojit.saha/Library/Android/sdk

export default function CheckoutView(props) {
  const [sound, setSound] = useState();
  const { t } = useTranslation();

  const [oneName, setName] = useState("");
  const [onePrice, setPrice] = useState("");
  const { totalSum, cart, swishSetting } = props;
  const plusNotes = [c4, d4, e4, f4, g4, a4, b4, c5];
  const minusNotes = [c5, b4, a4, g4, f4, e4, d4, c4];
  const [InputErrorName, setInputErrorName] = useState();
  const [InputErrorPrice, setInputErrorPrice] = useState();

  useFocusEffect(
    useCallback(() => {
      async function clearview() {
        setInputErrorName("");
        setInputErrorPrice("");
      }
      clearview();
    }, [])
  );

  function validate() {
    const expPrice = /^[0-9]{1,}$/;

    if (expPrice.test(onePrice.valueOf())) {
      console.log('Value of:', expPrice.test(onePrice.valueOf()))
      setPrice("")
      setInputErrorPrice("");
      saveItemOnce();
    } else {
      setInputErrorPrice(t("inputMessagePrice"));
    }
  }

  function saveItemOnce() {
    props.onPressAddItemOnce(oneName, onePrice);
  }

  async function playSound() {
    const { sound } = await Audio.Sound.createAsync(
      require("../../../../assets/katjingSound.mp3")
    );
    setSound(sound);
    await sound.playAsync();
  }

 



  async function playNote(file) {
    const { sound } = await Audio.Sound.createAsync(file);
    setSound(sound);
    // sound.setPositionAsync(300)
    // await sound.playFromPositionAsync(500);
    await sound.playAsync();
  }

  async function resetCart() {
    const Items = await showItems();
    const newCart = Items.map((Item, index) => {
      return { ...Item, amount: 0 };
    })
    props.setCart(newCart);
    props.calculationTotalSum(newCart)
  }

  function registration() {
    const saveAllInfo = async () => {
      const localData = JSON.parse(await AsyncStorage.getItem("PaymentLog")) || [];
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
            swishNumber: swishSetting.swishNumber,
            date: date,
          });
          const jsonValue = JSON.stringify(localData);
          await AsyncStorage.setItem("PaymentLog", jsonValue);
          resetCart()
          playSound();
          ToastKatjing(t('checkoutSaveSuccess'));
        }
      } catch (e) {
        ToastKatjing(t('checkoutSaveFailed'));
        console.log('PaymentLog Failed:', e);
      }
    };
    saveAllInfo();
  }

  useEffect(() => {
    return sound
      ? () => {
          console.log('Unloading Sound');
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <View>
      <KeyboardAvoidingView
      behavior={'position'}
      enable= {true}
      keyboardVerticalOffset= {170}
      style={styles.CheckoutContainer}>
      <View>

        <Text style={styles.header}>{t("checkoutHeaderText")}</Text>
        <ScrollView style={styles.itemScrollView}>
          {cart?.map((cartItem, index, arr) => {
            console.log("cartItem", cartItem);
            if (cartItem) {
              return (
                <View style={styles.itemContainer} key={cartItem?.id}>
                  <View style={styles.itemInnerContainerLeft}>
                    <Text style={styles.itemText}>{cartItem?.name}</Text>
                    <Text style={styles.itemText}>
                      {cartItem?.price} {t("checkoutAmountCost")}
                    </Text>
                  </View>
                  <View style={styles.itemInnerContainerRight}>
                    <TouchableOpacity
                      style={styles.modifyItemInCartButton}
                      onPress={async () => {
                        props.onPressRemoveOneItemToAmount(cartItem.id);
                        playNote(minusNotes[index % (minusNotes.length - 1)]);
                      }}
                    >
                      <AntDesign
                        style={{ padding: 7}}
                        name="minus"
                        size={28}
                        color="black"
                      />
                    </TouchableOpacity>
                    <Text style={styles.amountText}>
                      {cartItem?.amount} {t("checkoutAmountText")}
                    </Text>
                    <TouchableOpacity
                      style={styles.modifyItemInCartButton}
                      onPress={() => {
                        props.onPressAddOneItemToAmount(cartItem.id);
                        playNote(plusNotes[index % (plusNotes.length - 1)]);
                      }}
                    >
                      <AntDesign
                        style={{ padding: 7}}
                        name="plus"
                        size={28}
                        color="black"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }
          })}
        </ScrollView>

        <View>
          <SafeAreaView>
            <View style={styles.onePriceContainer}>
              <View style={styles.onePriceMassageview}>
                <Text style={styles.textToInput}>{t("oneCostNameText")}</Text>
                <TextInput
                  style={styles.textInputMessage}
                  value={oneName}
                  placeholder={t("oneCostNamePlaceholder")}
                  textInput="sentences"
                  maxLength={50}
                  onChangeText={setName}
                ></TextInput>
                <Text style={styles.inputErrorName}>
                  {InputErrorName}
                </Text>
              </View>
              <View style={styles.onePricePriceview}>
                <Text style={styles.textToInput}>{t("oneCostPriceText")}</Text>
                <TextInput
                  style={styles.textInputPrice}
                  value={onePrice}
                  keyboardType="numeric"
                  maxLength={4}
                  placeholder={t("oneCostPricePlaceholder")}
                  onChangeText={setPrice}
                ></TextInput>
                <Text style={styles.inputErrorPrice}>
                  {InputErrorPrice}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.addBtnStyle}
                onPress={() => {
                  validate();
                }}
              >
                <Text style={styles.addBtnStyleText}>
                  {t("oneCostButtonText")}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
        
      </View>

      <View>
        <View>
          <SafeAreaView>
            <View style={styles.newCustumerBtnView}>
              <TouchableOpacity
                style={styles.newCustumerBtnViewBtn}
                onPress={() => {
                  resetCart();
                }}
              >
                <Text style={styles.newCustumerBtnViewText}>
                  {t("swishViewNewCustumerText")}
                </Text>
              </TouchableOpacity>
              <Text style={styles.headerTotalSum}>
                {totalSum} {t("checkoutTotalSumValue")}
              </Text>
              <TouchableOpacity
                style={styles.newCustumerBtnViewBtn}
                onPress={() => {
                  registration();
                }}
              >
                <Text style={styles.newCustumerBtnViewText}>
                  {t("swishViewRegBuyText")}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
      </View>
      </KeyboardAvoidingView>
    </View>
  );
}
