import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Keyboard,
} from "react-native";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Audio } from "expo-av";
import c4 from "../../../../assets/tunes/c4.mp3";
import d4 from "../../../../assets/tunes/d4.mp3";
import e4 from "../../../../assets/tunes/e4.mp3";
import f4 from "../../../../assets/tunes/f4.mp3";
import g4 from "../../../../assets/tunes/g4.mp3";
import a4 from "../../../../assets/tunes/a4.mp3";
import b4 from "../../../../assets/tunes/b4.mp3";
import c5 from "../../../../assets/tunes/c5.mp3";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./checkoutViewStyle";
import { ToastKatjing } from "../../../services/ToastKatjing";

export default function CheckoutView(props) {
  const [setSound] = useState();
  const { t } = useTranslation();

  const [oneName, setName] = useState("");
  const [onePrice, setPrice] = useState("");
  const { cart } = props;
  const plusNotes = [c4, d4, e4, f4, g4, a4, b4, c5];
  const minusNotes = [c5, b4, a4, g4, f4, e4, d4, c4];


  function validateOneTimeItem() {
    const expPrice = /^[0-9]{1,}$/;

    if (expPrice.test(onePrice.valueOf())) {
      return true;
    } else {
      return false;
    }
  }

  function addOneTimeItemToCart(){
    if (!validateOneTimeItem()) {
      ToastKatjing(t("inputMessagePrice"));
      return;
    }
    props.onPressAddItemOnce(oneName, onePrice);
    setName("");
    setPrice("");
    Keyboard.dismiss();
  }

  async function playNote(file) {
    const { sound } = await Audio.Sound.createAsync(file);
    setSound(sound);
    // sound.setPositionAsync(300)
    // await sound.playFromPositionAsync(500);
    await sound.playAsync();
  }

  return (
    <View style={styles.checkoutContainer}>
      <View >
        <Text style={styles.header}>
          {t("checkoutHeaderText")}
        </Text>
        <View>
          {cart?.map((cartItem, index, arr) => {
            if (cartItem) {
              return (
                <View
                  style={styles.itemContainer}
                  key={cartItem?.id}
                >
                  <View style={styles.itemInnerContainerLeft}>
                    <Text style={styles.itemText}>
                      {cartItem?.name}
                    </Text>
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
                        style={{ padding: 4, paddingRight: 7, paddingLeft: 7 }}
                        name="minus"
                        size={20}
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
                        style={{ padding: 4, paddingRight: 7, paddingLeft: 7 }}
                        name="plus"
                        size={20}
                        color="black"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }
          })}
        </View>

        <View>
          <View style={styles.onePriceContainer}>
            <View style={styles.onePriceNameView}>
              <Text style={styles.inputLabel}>
                {t("oneCostNameText")}
              </Text>
              <TextInput
                style={styles.inputText}
                value={oneName}
                placeholder={t("oneCostNamePlaceholder")}
                textInput="sentences"
                maxLength={50}
                onChangeText={setName}
              ></TextInput>
            </View>
            <View style={styles.onePricePriceview}>
              <Text style={styles.inputLabel}>
                {t("oneCostPriceText")}
              </Text>
              <TextInput
                style={styles.inputText}
                value={onePrice}
                keyboardType="numeric"
                maxLength={4}
                placeholder={t("oneCostPricePlaceholder")}
                onChangeText={setPrice}
              ></TextInput>
            </View>
            <View style={styles.onePriceButtonview}>
              <Text style={styles.inputLabel}>
                {" "}
              </Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                    addOneTimeItemToCart();
                }}
              >
                <Text style={styles.buttonText}>
                  {t("oneCostButtonText")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
