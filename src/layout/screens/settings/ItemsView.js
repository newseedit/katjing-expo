import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Keyboard,
  Alert,
} from "react-native";
import { setItems, getItems, deleteAllItems } from "../../../services/handleItems";
import { useState, useCallback, use } from "react";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/core";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./ItemsViewStyle";

export function ItemsView() {
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);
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

    <View style={styles.itemsContainer}>
      <View>
        <View style={styles.itemsHeaderContainer}>
          <Text style={styles.header}>{t("addItemTextHeader")}</Text>

          <TouchableOpacity
            style={{ ...styles.button, ...styles.buttonDanger }}
            onPress={() => {
              setShowDeleteAllModal(true);
            }}
          >
            <Text style={[styles.buttonText, styles.buttonTextDanger]}>
              {t("deliteAllItemsBtn")}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.itemsAddItemContainer}>
          <View style={styles.itemsNameContainer}>
            <Text style={styles.inputLabel}>{t("addItemText1")}</Text>
            <TextInput
              style={styles.inputText}
              value={name}
              placeholder={t("addItemTextPlaceholder1")}
              onChangeText={setName}
            ></TextInput>
            <Text style={styles.inputTextError}>{InputErrorName}</Text>
          </View>
          <View style={styles.itemsPriceContainer}>
            <Text style={styles.inputLabel}>{t("addItemText2")}</Text>
            <TextInput
              style={styles.inputText}
              value={price}
              placeholder={t("addItemTextPlaceholder2")}
              keyboardType="numeric"
              maxLength={4}
              onChangeText={setPrice}
            ></TextInput>
            <Text style={styles.inputTextError}>{InputErrorPrice}</Text>
          </View>
          <View style={styles.itemsAddContainer}>
            <Text style={styles.inputLabel}>{" "}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                Keyboard.dismiss();
                validateAddItem();
              }}
            >
              <Text style={styles.buttonText}>
                {t("addItemButtonText")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.itemsListContainer}>
        <Text style={styles.header}>{t("itemList")}</Text>
        {cart.map((itemInCart, index) => {
          return (
            <View style={styles.itemContainer} key={itemInCart.id}>
              <View style={styles.itemContainerInner}>
                <Text numberOfLines={1} style={styles.itemListName}>{itemInCart.name} </Text>
                <Text style={styles.itemListPrice}>{itemInCart.price} {t("checkoutAmountCost")}</Text>
              </View>
              <View style={styles.itemControlContainer}>
                {(index + 1 < cart.length) ? /* if it's not the last button show the button */
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      changeItemOrder(index, "down");
                    }}
                  >
                    <AntDesign
                      style={styles.buttonText}
                      name="arrowdown"
                      size={20}
                      color="black"
                    />
                  </TouchableOpacity>
                  :
                  <View style={[styles.button, styles.buttonInactive]}>
                    <AntDesign
                      style={[styles.buttonText, styles.buttonTextInactive]}
                      name="arrowdown"
                      size={20}
                      color="black"
                    />
                  </View>
                }

                {(index > 0) ? /* if it's not the first item show the active button */
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      changeItemOrder(index, "up");
                    }}
                  >
                    <AntDesign
                      style={styles.buttonText}
                      name="arrowup"
                      size={20}
                      color="black"
                    />
                  </TouchableOpacity>
                  :
                  <View style={[styles.button, styles.buttonInactive]}>
                    <AntDesign
                      style={[styles.buttonText, styles.buttonTextInactive]}
                      name="arrowup"
                      size={20}
                      color="black"
                    /></View>
                }

                <TouchableOpacity
                  style={{ ...styles.button, ...styles.buttonDanger }}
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
                    style={[styles.buttonText, styles.buttonTextDanger]}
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
        visible={showDeleteAllModal}
        onRequestClose={() => {
          setShowDeleteAllModal(false)
        }}
        transparent={true}
        supportedOrientations={["portrait", "landscape"]}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.header}>
            {t('settingDeliteAllItemsHeader')}
          </Text>
          <Text style={styles.paragraph}>
            {t('settingDeliteAllItemText')}
          </Text>
          <View style={styles.modalButtonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                setShowDeleteAllModal(false);
              }}
            >
              <Text style={styles.buttonText}>
                {t('settingDeliteAllItemBtnBack')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonDanger]}
              onPress={() => {
                setShowModal(false);
                deleteAllItems();
                setCart([]);
              }}
            >
              <Text style={[styles.buttonText, styles.buttonTextDanger]}>
                {t('settingDeliteAllItemBtnDelete')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}


