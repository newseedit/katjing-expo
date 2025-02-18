import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Dimensions,
  useWindowDimensions,
  keyboard,
  Keyboard,
  Platform,
  ToastAndroid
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
  const { viewSwish, showSwish, setShowSwish } = props;
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;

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

  function validateItemOnce() {
    const expPrice = /^[0-9]{1,}$/;

    if (expPrice.test(onePrice.valueOf())) {
      console.log("Value of:", expPrice.test(onePrice.valueOf()));
      setName("");
      setPrice("");
      setInputErrorPrice("");
      saveItemOnce();
      // TODO: Dismiss keyboard
    } else {
      setInputErrorPrice(t("inputMessagePrice"));
      setTimeout(() => {
        setInputErrorPrice(t(""));
      }, 3000);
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
    });
    props.setCart(newCart);
    props.calculationTotalSum(newCart);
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
            swishNumber: swishSetting.swishNumber,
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
    <View>
      <KeyboardAvoidingView
        behavior={"position"}
        enable={true}
        keyboardVerticalOffset={170}
        style={styles({ checkDimension: checkDimension }).CheckoutContainer}
      >
        <View>
          <Text style={styles({ checkDimension: checkDimension }).header}>
            {t("checkoutHeaderText")}
          </Text>
          {/* TODO: Add visual hint for scrolling */}
          <ScrollView
            style={styles({ checkDimension: checkDimension }).itemScrollView}
          >
            {cart?.map((cartItem, index, arr) => {
              console.log("cartItem", cartItem);
              if (cartItem) {
                return (
                  <View
                    style={
                      styles({ checkDimension: checkDimension }).itemContainer
                    }
                    key={cartItem?.id}
                  >
                    <View
                      style={
                        styles({ checkDimension: checkDimension })
                          .itemInnerContainerLeft
                      }
                    >
                      <Text
                        style={
                          styles({ checkDimension: checkDimension }).itemText
                        }
                      >
                        {cartItem?.name}
                      </Text>
                      <Text
                        style={
                          styles({ checkDimension: checkDimension }).itemText
                        }
                      >
                        {cartItem?.price} {t("checkoutAmountCost")}
                      </Text>
                    </View>
                    <View
                      style={
                        styles({ checkDimension: checkDimension })
                          .itemInnerContainerRight
                      }
                    >
                      <TouchableOpacity
                        style={
                          styles({ checkDimension: checkDimension })
                            .modifyItemInCartButton
                        }
                        onPress={async () => {
                          props.onPressRemoveOneItemToAmount(cartItem.id);
                          playNote(minusNotes[index % (minusNotes.length - 1)]);
                        }}
                      >
                        <AntDesign
                          style={{ padding: 7 }}
                          name="minus"
                          size={checkDimension ? 28 : 23}
                          color="black"
                        />
                      </TouchableOpacity>
                      <Text
                        style={
                          styles({ checkDimension: checkDimension }).amountText
                        }
                      >
                        {cartItem?.amount} {t("checkoutAmountText")}
                      </Text>
                      <TouchableOpacity
                        style={
                          styles({ checkDimension: checkDimension })
                            .modifyItemInCartButton
                        }
                        onPress={() => {
                          props.onPressAddOneItemToAmount(cartItem.id);
                          playNote(plusNotes[index % (plusNotes.length - 1)]);
                        }}
                      >
                        <AntDesign
                          style={{ padding: 7 }}
                          name="plus"
                          size={checkDimension ? 28 : 23}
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
              <View
                style={
                  styles({ checkDimension: checkDimension }).onePriceContainer
                }
              >
                <View
                  style={
                    styles({ checkDimension: checkDimension })
                      .onePriceMassageview
                  }
                >
                  <Text
                    style={
                      styles({ checkDimension: checkDimension }).textToInput
                    }
                  >
                    {t("oneCostNameText")}
                  </Text>
                  <TextInput
                    style={
                      styles({ checkDimension: checkDimension })
                        .textInputMessage
                    }
                    value={oneName}
                    placeholder={t("oneCostNamePlaceholder")}
                    textInput="sentences"
                    maxLength={50}
                    onChangeText={setName}
                  ></TextInput>
                  <Text
                    style={
                      styles({ checkDimension: checkDimension }).inputErrorName
                    }
                  >
                    {InputErrorName}
                  </Text>
                </View>
                <View
                  style={
                    styles({ checkDimension: checkDimension }).onePricePriceview
                  }
                >
                  <Text
                    style={
                      styles({ checkDimension: checkDimension }).textToInput
                    }
                  >
                    {t("oneCostPriceText")}
                  </Text>
                  <TextInput
                    style={
                      styles({ checkDimension: checkDimension }).textInputPrice
                    }
                    value={onePrice}
                    keyboardType="numeric"
                    maxLength={4}
                    placeholder={t("oneCostPricePlaceholder")}
                    onChangeText={setPrice}
                  ></TextInput>
                  <Text
                    style={
                      styles({ checkDimension: checkDimension }).inputErrorPrice
                    }
                  >
                    {InputErrorPrice}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles({ checkDimension: checkDimension }).addBtnStyle}
                  onPress={() => {
                    Keyboard.dismiss();
                    validateItemOnce();
                  }}
                  disabled = {onePrice === ""}
                >
                  <Text
                    style={
                      styles({ checkDimension: checkDimension }).addBtnStyleText
                    }
                  >
                    {t("oneCostButtonText")}
                  </Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </View>


         
            <View>
              <SafeAreaView>
                <View
                  style={
                    styles({ checkDimension: checkDimension }).newCustumerBtnView
                  }
                >
                  <TouchableOpacity
                    style={
                      styles({ checkDimension: checkDimension })
                        .newCustumerBtnViewBtn
                    }
                    onPress={() => {
                      resetCart();
                      setShowSwish(false);
                    }}
                  >
                    <Text
                      style={
                        styles({ checkDimension: checkDimension })
                          .newCustumerBtnViewText
                      }
                    >
                      {t("swishViewNewCustumerText")}
                    </Text>
                  </TouchableOpacity>
                  <Text
                    style={
                      styles({ checkDimension: checkDimension }).headerTotalSum
                    }
                  >
                    {totalSum} {t("checkoutTotalSumValue")}
                  </Text>

                  {cart?.some((item) => item.amount > 0) ?(
                    
                    <TouchableOpacity
                    style={
                      styles({ checkDimension: checkDimension })
                        .newCustumerBtnViewBtn
                    }
                    onPress={() => {
                      registration();
                    }}
                  >
                    {showSwish ? (
                      <Text
                        style={styles({ checkDimension: checkDimension }).newCustumerBtnViewText}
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
                        style={styles({ checkDimension: checkDimension }).newCustumerBtnViewText}
                        onPress={() => {
                            // If the total sum is greater than 0, show Swish view
                            setShowSwish(true);
                            viewSwish(); // Show Swish flow
                          }
                        }
                      >
                        {t("showQRcodetext")}
                      </Text>
                    )}

                  </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={
                        styles({ checkDimension: checkDimension })
                          .newCustumerBtnViewBtn
                      }
                    >
                      <Text
                        style={
                          styles({ checkDimension: checkDimension })
                            .newCustumerBtnViewText
                        }
                        onPress={() => {
                          ToastKatjing(t("errorRegister"));
                          setShowSwish(false);
                          
                        }
                        }
                      >

                        {t("showQRcodetext")}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </SafeAreaView>
            </View>
          </View>
      
      </KeyboardAvoidingView>
    </View>
  );
}
