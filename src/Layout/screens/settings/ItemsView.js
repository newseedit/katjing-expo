import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  useWindowDimensions,
  Keyboard, 
  Linking
} from "react-native";
import { onPressAddCart } from "../../../services/handleItems";
import { useState, useCallback, use } from "react";
import { useTranslation } from "react-i18next";
import { showItems } from "../../../services/handleItems";
import { useFocusEffect } from "@react-navigation/core";
import { deleteAllItems } from "../../../services/handleItems";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./itemViewStyle";
import useGoogleLogin from "./useGoogleLogin";
import { useEffect } from "react";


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
  const { login, accessToken, refreshAccessToken } = useGoogleLogin();

  const handleLogin = async () => {
    login();
  };

  const createSpreadsheet = async () => {
    try {
      const response = await fetch("https://sheets.googleapis.com/v4/spreadsheets", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          properties: {
            title: "Varor",
          },
        }),
      });

      const data = await response.json();

      if (response.ok && data.spreadsheetId) {
        const spreadsheetUrl = `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}`;
        Linking.openURL(spreadsheetUrl);
      } else {
        console.error("Failed to create spreadsheet:", data);
      }
    } catch (error) {
      console.error("Error creating spreadsheet:", error);
    }
  };

  useEffect(() => {
    if (accessToken) {
      createSpreadsheet();
    }
  }, [accessToken]);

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

  function deleteItemId (key) {
    const id = key
    setCart(cart.filter((item) => item.id !== id))
  }

  return (
    <View style={styles({ checkDimension: checkDimension }).addItemsContainer}>
      <View>
        <View style={styles({ checkDimension: checkDimension }).addItemContainerInner}>
          <Text style={styles({ checkDimension: checkDimension }).header}>{t("addItemTextHeader")}</Text>
          <TouchableOpacity
            style={styles({ checkDimension: checkDimension }).googlesheetBtnStyle}
            onPress={() => {
              handleLogin();
            }}
          >
            <Text style={styles({ checkDimension: checkDimension }).googlesheetBtnStyleText}>
              {t("Varor från Google Sheet")}
            </Text>
          </TouchableOpacity>

           {/*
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
            */}
        </View>
        <SafeAreaView style={styles({ checkDimension: checkDimension }).saveAreaContainer}>
          <View style= {styles({ checkDimension: checkDimension }).innerItemContainer}>
            <View style= {styles({ checkDimension: checkDimension }).innerItemContainerLeft}>
             <Text style={styles({ checkDimension: checkDimension }).text}>{t("addItemText1")}</Text>
              <TextInput
                style={styles({ checkDimension: checkDimension }).textInputAddItemName}
                value={name}
                placeholder={"\uD83C\uDF6B" + t("addItemTextPlaceholder1")}
                onChangeText={setName}
              ></TextInput>
              <Text style= {styles({ checkDimension: checkDimension }).InputErrorName}>{InputErrorName}</Text>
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
              style={styles({ checkDimension: checkDimension }).addBtnStyle}
               onPress={() => {
               Keyboard.dismiss();
               validateAddItem();
              }}
            >
              <Text style={styles({ checkDimension: checkDimension }).addBtnStyleText}>{t("addItemButtonText")}</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>

      <View style={styles({ checkDimension: checkDimension }).itemListView}>
        <Text style={styles({ checkDimension: checkDimension }).header}>{t("itemList")}</Text>
        {cart.map((itemInCart, index) => {
          return (
            <View style={styles({ checkDimension: checkDimension }).itemContainer} key={itemInCart.id}>
              <View style={styles({ checkDimension: checkDimension }).itemInnerContainerLeft}>
                <Text style={styles({ checkDimension: checkDimension }).itemNameText}>{itemInCart.name} </Text>
                <Text style={styles({ checkDimension: checkDimension }).itemText}>{itemInCart.price}{t("checkoutAmountCost")}</Text>
              </View>
              <View style={styles({ checkDimension: checkDimension }).itemInnerContainerRight}>
              { (index + 1 < cart.length) ? /* if it's not the last button show the button */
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

             { (index > 0) ? /* if it's not the first item show the active button */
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
                    deleteItemId(itemInCart.id);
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
                  <Text style={{...styles({ checkDimension: checkDimension }).lockBtnText, color: '#D60000'}}>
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


