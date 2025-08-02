import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Keyboard,
  Alert,
} from "react-native";
import { useState, useCallback, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/core";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./ItemsViewStyle";
import { SettingsContext } from "../../../context/SettingsContext";
import { ToastKatjing } from "../../../services/ToastKatjing";

export function ItemsView() {
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [InputErrorName, setInputErrorName] = useState();
  const [InputErrorPrice, setInputErrorPrice] = useState();
  const [itemListState, setitemListState] = useState([]);
  const {
    itemList, setItemList,
    saveSettings
  } = useContext(SettingsContext);


  useEffect(() => {
    // Initialize itemListState with the current itemList from context
    setitemListState(itemList);
  }, [itemList]);


  useFocusEffect(
    useCallback(() => {
      clearItemInput();
    }, [])
  );

  function validateAddItem() {

    if (validateName() && validatePrice()) {
      saveItem();
      clearItemInput();
    }

    if (!validatePrice()) {
      console.log("Price is not valid");
      ToastKatjing(t("inputMessagePrice"));
    }

    if (!validateName()) {
      console.log("Name is not valid");
      ToastKatjing(t("inputMessageName"));
    }
  }

  function validateName() {
    const expName = /^.{1,}$/;
    if (expName.test(name.valueOf())) {
      return true;
    }
    else {
      return false
    }
  }

  function validatePrice() {
    const expPrice = /^[0-9]{1,}$/;
    if (expPrice.test(price.valueOf())) {
      return true;
    }
    else {
      return false
    }
  }

  function saveItem() {
    if (validateName() && validatePrice()) {
      const id = new Date().valueOf();
      const newitemListState = [...itemListState, { name, price, id }]
      setitemListState(newitemListState);
      setItemList(newitemListState);
      saveSettings(true);
      clearItemInput();
    }
  }

  const clearItemInput = () => {
    setName("");
    setPrice("");
    setInputErrorName("");
    setInputErrorPrice("");
  };

  const changeItemOrder = async (index, direction) => {
    if (index === 0 && direction == "up") {
      return;
    }
    if (index === itemListState.length - 1 && direction == "down") {
      return;
    }
    const newitemListState = [...itemListState];
    const movedItem = newitemListState.splice(index, 1)[0];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    newitemListState.splice(newIndex, 0, movedItem);
    setitemListState(newitemListState);
    setItemList(newitemListState);
    saveSettings(true);
  };

  function deleteItemId(key) {
    const id = key
    const newitemListState = itemListState.filter((item) => item.id !== id);
    setitemListState(newitemListState);
    setItemList(newitemListState);
    saveSettings(true);
  }

  function deleteAllItems() {
    setShowDeleteAllModal(false);
    setitemListState([]);
    setItemList([]);
    saveSettings(true);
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
              style={[
                styles.inputText,
                (name.length && !validateName()) && styles.inputTextError,
              ]}
              value={name}
              placeholder={t("addItemTextPlaceholder1")}
              onChangeText={setName}
            ></TextInput>
          </View>
          <View style={styles.itemsPriceContainer}>
            <Text style={styles.inputLabel}>{t("addItemText2")}</Text>
            <TextInput
              style={[
                styles.inputText,
                (price.length && !validatePrice()) && styles.inputTextError,
              ]}
              value={price}
              placeholder={t("addItemTextPlaceholder2")}
              keyboardType="numeric"
              maxLength={4}
              onChangeText={setPrice}
            ></TextInput>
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
        <Text style={styles.header}>{t("checkoutHeaderText")}</Text>
        {itemListState.map((currentItem, index) => {
          return (
            <View style={styles.itemContainer} key={currentItem.id}>
              <View style={styles.itemContainerInner}>
                <Text numberOfLines={1} style={styles.itemListStateName}>{currentItem.name} </Text>
                <Text style={styles.itemListStatePrice}>{currentItem.price} {t("checkoutAmountCost")}</Text>
              </View>
              <View style={styles.itemControlContainer}>
                {(index + 1 < itemListState.length) ? /* if it's not the last button show the button */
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
                            deleteItemId(currentItem.id);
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
                deleteAllItems();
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


