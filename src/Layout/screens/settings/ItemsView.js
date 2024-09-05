import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { onPressAddCart } from "../../../services/handleItems";
import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { showItems } from "../../../services/handleItems";
import { useFocusEffect } from "@react-navigation/core";
import { deleteAllItems } from "../../../services/handleItems";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./itemViewStyle";

export function ItemsView() {
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cart, setCart] = useState([]);
  const [InputErrorName, setInputErrorName] = useState();
  const [InputErrorPrice, setInputErrorPrice] = useState();

  function validate() {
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
    if (name!="" && price!="") { 
      const id = new Date().valueOf();
      const addItemCart =[...cart, {name, price, id}] 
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
        const Items = await showItems();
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
        onPressAddCart(cart)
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

  function deliteOneItem (key) {
    const id = key
    setCart(cart.filter((item) => item.id !== id))
  }

  return (
    <View style={styles.addItemsContainer}>
      <View>
        <View style={styles.addItemContainerInner}>
          <Text style={styles.header}>{t("addItemTextHeader")}</Text>
           {
          <TouchableOpacity
            style={styles.deliteBtnStyle}
            onPress={() => {
              setShowModal(true);
            }}
          >
            <Text style={styles.deliteBtnStyleText}>
              {t("deliteAllItemsBtn")}
            </Text>
          </TouchableOpacity>
            }
        </View>
        <SafeAreaView style={styles.saveAreaContainer}>
          <View style= {styles.innerItemContainer}>
            <View style= {styles.innerItemContainerLeft}>
             <Text style={styles.text}>{t("addItemText1")}</Text>
              <TextInput
                style={styles.textInputAddItemName}
                value={name}
                placeholder={"\uD83C\uDF6B" + t("addItemTextPlaceholder1")}
                onChangeText={setName}
              ></TextInput>
              <Text style= {styles.InputErrorName}>{InputErrorName}</Text>
            </View>
            <View>
              <Text style={styles.text}>{t("addItemText2")}</Text>
              <TextInput
                style={styles.textInputAddItemPrice}
                value={price}
                placeholder={t("addItemTextPlaceholder2")}
                keyboardType="numeric"
                maxLength={4}
                onChangeText={setPrice}
              ></TextInput>
              <Text style={styles.InputErrorPrice}>{InputErrorPrice}</Text>
            </View>
              <TouchableOpacity
              style={styles.addBtnStyle}
               onPress={() => {
               validate();
              }}
            >
              <Text style={styles.addBtnStyleText}>{t("addItemButtonText")}</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>

      <View style={styles.itemListView}>
        <Text style={styles.header}>{t("itemList")}</Text>
        {cart.map((itemInCart, index) => {
          return (
            <View style={styles.itemContainer} key={itemInCart.id}>
              <View style={styles.itemInnerContainerLeft}>
                <Text style={styles.itemNameText}>{itemInCart.name} </Text>
                <Text style={styles.itemText}>{itemInCart.price}{t("checkoutAmountCost")}</Text>
              </View>
              <View style={styles.itemInnerContainerRight}>
              { (index + 1 < cart.length) ? /* if it's not the last button show the button */
                <TouchableOpacity
                  style={styles.placechangeBtn}
                  onPress={() => {
                    changeItemOrder(index, "down");
                  }}
                >
                  <AntDesign
                    style={styles.placechangeBtnText}
                    name="arrowdown"
                    size={20}
                    color="black"
                  />
                </TouchableOpacity>
                 :
                 <View style={styles.placechangeBtnInactive}><AntDesign
                 style={styles.placechangeBtnTextInactive}
                 name="arrowdown"
                 size={20}
                 color="black"
               /></View>
             }

             { (index > 0) ? /* if it's not the first item show the active button */
                <TouchableOpacity
                  style={styles.placechangeBtn}
                  onPress={() => {
                    changeItemOrder(index, "up");
                  }}
                >
                  <AntDesign
                    style={styles.placechangeBtnText}
                    name="arrowup"
                    size={20}
                    color="black"
                  />
                </TouchableOpacity>
                 :
                  <View style={styles.placechangeBtnInactive}><AntDesign
                  style={styles.placechangeBtnTextInactive}
                  name="arrowup"
                  size={20}
                  color="black"
                /></View>
             }

                <TouchableOpacity
                  style={styles.deliteOneItemBtn}
                  onPress={() => {
                    deliteOneItem(itemInCart.id);
                  }}
                >
                  <AntDesign
                    style={styles.placechangeBtnText}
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
        >
          <View style={styles.modalContainer}>
            <SafeAreaView>
              <Text style={styles.header}>
                {t('settingDeliteAllItemsHeader')}
              </Text>
              <Text style={styles.instruction}>
                {t('settingDeliteAllItemText')}
              </Text>
              <View style={styles.modalButtonContainer}>
                <TouchableOpacity
                  style={styles.lockBtn}
                    onPress={() => {
                      setShowModal(false)
                    }}
                >
                  <Text style={{...styles.lockBtnText, color: '#D60000'}}>
                    {t('settingDeliteAllItemBtnBack')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.lockBtn}
                  onPress={() => {
                    setShowModal(false);
                    deleteAllItems();
                    setCart([]);
                  }}
                >
                  <Text style={styles.lockBtnText}>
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


