import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  useWindowDimensions,
  Keyboard,
  Alert,
} from "react-native";
import { setItems, getItems, deleteAllItems } from "../../../services/handleItems";
import { useState, useCallback, use } from "react";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/core";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./itemViewStyle";

export function ItemsView() {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;

  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cart, setCart] = useState([]);
  const [InputErrorName, setInputErrorName] = useState();
  const [InputErrorPrice, setInputErrorPrice] = useState();


  function validateAddItem() {
    const expName = /^.{2,}$/;
    const expPrice = /^[0-9]{1,}$/;

    if (expName.test(name.valueOf()) && expPrice.test(price.valueOf())) {
      setInputErrorName("");
      setInputErrorPrice("");
      saveItem();
    } else if (expPrice.test(price.valueOf())) {
      setInputErrorName(t("inputMessageName"));
      setInputErrorPrice("");
    } else if (expName.test(name.valueOf())) {
      setInputErrorPrice(t("inputMessagePrice"));
      setInputErrorName("");
    } else {
      setInputErrorName(t("inputMessageName"));
      setInputErrorPrice(t("inputMessagePrice"));
    }
  }

  function saveItem() {
    if (name != "" && price != "") {
      const id = new Date().valueOf();
      const addItemCart = [...cart, { name, price, id }]
      setCart(addItemCart)
      clearItemInput();
    }
  }

  function clearItemInput() {
    setName(""), setPrice("");
  }

  useFocusEffect(
    useCallback(() => {
      async function viewItems() {
        const Items = await getItems();
        setCart(
          Items.map((Item) => {
            return { ...Item, amount: 0 };
          })
        );
      }
      viewItems();
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      function saveListToLocal() {
        setItems(cart)
      }
      saveListToLocal();
    }, [cart])
  );

  useFocusEffect(
    useCallback(() => {
      async function clearview() {
        setInputErrorName("");
        setInputErrorPrice("");
      }
      clearview();
    }, [])
  );

  const changeItemOrder = async (index, direction) => {
    if (index === 0 && direction == "up") {
      return;
    }
    if (index === cart.length - 1 && direction == "down") {
      return;
    }
    const newCart = [...cart];
    const movedItem = newCart.splice(index, 1)[0];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    newCart.splice(newIndex, 0, movedItem);
    setCart(newCart);
  };

  function deleteItemId(key) {
    const id = key
    setCart(cart.filter((item) => item.id !== id))
  }

  return (

    <View style={styles({ checkDimension: checkDimension }).addItemsContainer}>
      <View>
        <View style={styles({ checkDimension: checkDimension }).addItemContainerInner}>
          <Text style={styles({ checkDimension: checkDimension }).header}>{t("addItemTextHeader")}</Text>

          <TouchableOpacity
            style={styles({ checkDimension: checkDimension }).deliteBtnStyle}
            onPress={() => {
              setShowModal(true);
            }}
          >
            <Text style={styles({ checkDimension: checkDimension }).deliteBtnStyleText}>
              {t("deliteAllItemsBtn")}
            </Text>
          </TouchableOpacity>
        </View>
        <SafeAreaView style={styles({ checkDimension: checkDimension }).saveAreaContainer}>
          <View style={styles({ checkDimension: checkDimension }).innerItemContainer}>
            <View style={styles({ checkDimension: checkDimension }).innerItemContainerLeft}>
              <Text style={styles({ checkDimension: checkDimension }).text}>{t("addItemText1")}</Text>
              <TextInput
                style={styles({ checkDimension: checkDimension }).textInputAddItemName}
                value={name}
                placeholder={"sadfdsf"+t("addItemTextPlaceholder1")}
                onChangeText={setName}
              ></TextInput>
              <Text style={styles({ checkDimension: checkDimension }).InputErrorName}>{InputErrorName}</Text>
            </View>
            <View>
              <Text style={styles({ checkDimension: checkDimension }).text}>{t("addItemText2")}</Text>
              <TextInput
                style={styles({ checkDimension: checkDimension }).textInputAddItemPrice}
                value={price}
                placeholder={t("addItemTextPlaceholder2")}
                keyboardType="numeric"
                maxLength={4}
                onChangeText={setPrice}
              ></TextInput>
              <Text style={styles({ checkDimension: checkDimension }).InputErrorPrice}>{InputErrorPrice}</Text>
            </View>

              <TouchableOpacity
                style={styles({ checkDimension }).addBtnStyle}
                onPress={() => {
                  Keyboard.dismiss();
                  validateAddItem();
                }}
              >
                <Text style={styles({ checkDimension }).addBtnStyleText}>
                  {t("addItemButtonText")}
                </Text>
              </TouchableOpacity>
            </View>
        </SafeAreaView>
      </View>

      <View style={styles({ checkDimension: checkDimension }).itemListView}>
        <Text style={styles({ checkDimension: checkDimension }).header}>{t("itemList")}</Text>
        {cart.map((itemInCart, index) => {
          console.log("Item in cart:", itemInCart, "Index:", index);
          return (
            <View style={styles({ checkDimension: checkDimension }).itemContainer} key={itemInCart.id}>
              <View style={styles({ checkDimension: checkDimension }).itemInnerContainerLeft}>
                <Text style={styles({ checkDimension: checkDimension }).itemNameText}>{itemInCart.name} </Text>
                <Text style={styles({ checkDimension: checkDimension }).itemText}>{itemInCart.price}{t("checkoutAmountCost")}</Text>
              </View>
              <View style={styles({ checkDimension: checkDimension }).itemInnerContainerRight}>
                {(index + 1 < cart.length) ? /* if it's not the last button show the button */
                  <TouchableOpacity
                    style={styles({ checkDimension: checkDimension }).placechangeBtn}
                    onPress={() => {
                      changeItemOrder(index, "down");
                    }}
                  >
                    <AntDesign
                      style={styles({ checkDimension: checkDimension }).placechangeBtnText}
                      name="arrowdown"
                      size={20}
                      color="black"
                    />
                  </TouchableOpacity>
                  :
                  <View style={styles({ checkDimension: checkDimension }).placechangeBtnInactive}><AntDesign
                    style={styles({ checkDimension: checkDimension }).placechangeBtnTextInactive}
                    name="arrowdown"
                    size={20}
                    color="black"
                  /></View>
                }

                {(index > 0) ? /* if it's not the first item show the active button */
                  <TouchableOpacity
                    style={styles({ checkDimension: checkDimension }).placechangeBtn}
                    onPress={() => {
                      changeItemOrder(index, "up");
                    }}
                  >
                    <AntDesign
                      style={styles({ checkDimension: checkDimension }).placechangeBtnText}
                      name="arrowup"
                      size={20}
                      color="black"
                    />
                  </TouchableOpacity>
                  :
                  <View style={styles({ checkDimension: checkDimension }).placechangeBtnInactive}><AntDesign
                    style={styles({ checkDimension: checkDimension }).placechangeBtnTextInactive}
                    name="arrowup"
                    size={20}
                    color="black"
                  /></View>
                }

                <TouchableOpacity
                  style={styles({ checkDimension: checkDimension }).deleteItemBtn}
                  onPress={() => {
                    Alert.alert(
                      t('settingDeliteItemHeader'),
                      t('settingDeliteItemText'),
                      [
                        {
                          text: t('settingGoogleDataDeleteCancelBtn'),
                          style: "cancel",
                        },
                        {
                          text: t('settingDeliteAllItemBtnDelete'),
                          onPress: () => {
                            deleteItemId(itemInCart.id);
                          },
                        },
                      ]
                    );
                  }}
                >
                  <AntDesign
                    style={styles({ checkDimension: checkDimension }).placechangeBtnText}
                    name="delete"
                    size={20}
                    color="#D60000"
                  />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
      <Modal
        animationType='slide'
        visible={showModal}
        onRequestClose={() => {
          setShowModal(false)
        }}
        transparent={true}
        supportedOrientations={["portrait", "landscape"]}
      >
        <View style={styles({ checkDimension: checkDimension }).modalContainer}>
          <SafeAreaView>
            <Text style={styles({ checkDimension: checkDimension }).header}>
              {t('settingDeliteAllItemsHeader')}
            </Text>
            <Text style={styles({ checkDimension: checkDimension }).instruction}>
              {t('settingDeliteAllItemText')}
            </Text>
            <View style={styles({ checkDimension: checkDimension }).modalButtonContainer}>
              <TouchableOpacity
                style={styles({ checkDimension: checkDimension }).lockBtn}
                onPress={() => {
                  setShowModal(false)
                }}
              >
                <Text style={{ ...styles({ checkDimension: checkDimension }).lockBtnText, color: '#D60000' }}>
                  {t('settingDeliteAllItemBtnBack')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles({ checkDimension: checkDimension }).lockBtn}
                onPress={() => {
                  setShowModal(false);
                  deleteAllItems();
                  setCart([]);
                }}
              >
                <Text style={styles({ checkDimension: checkDimension }).lockBtnText}>
                  {t('settingDeliteAllItemBtnDelete')}
                </Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
}


