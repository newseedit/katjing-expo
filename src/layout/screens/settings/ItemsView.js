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
import { itemViewStyle } from "./ItemsViewStyle";
import { SettingsContext } from "../../../context/SettingsContext";
import { ToastKatjing } from "../../../services/ToastKatjing";
import CustomButton from "../../../components/CustomButton";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";


export function ItemsView() {
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [itemListState, setitemListState] = useState([]);
  const {
    itemList, setItemList,
    saveSettings
  } = useContext(SettingsContext);
  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(itemViewStyle, themeSettings);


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
      Keyboard.dismiss();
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

  const confirmDeleteItem = (key) => {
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
  }

  const deleteItemId = (key) => {
    const id = key
    const newitemListState = itemListState.filter((item) => item.id !== id);
    setitemListState(newitemListState);
    setItemList(newitemListState);
    saveSettings(true);
  }

  const deleteAllItems = () => {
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
            <CustomButton
              label={t("addItemButtonText")}
              onPress={() => {
                validateAddItem();
              }}
              styleContainer={styles.button}
              styleLabel={styles.buttonText}
            />
          </View>
        </View>
      </View>

      <View style={styles.itemsListContainer}>
        <Text style={styles.header}>{t("checkoutHeaderText")}</Text>
        {itemListState.map((currentItem, index) => {
          return (
            <View style={styles.itemContainer} key={currentItem.id}>
              <View style={styles.itemContainerInner}>
                <Text numberOfLines={1} style={styles.itemListName}>{currentItem.name} </Text>
                <Text style={styles.itemListPrice}>{currentItem.price} {t("checkoutAmountCost")}</Text>
              </View>
              <View style={styles.itemControlContainer}>
                {(index + 1 < itemListState.length) ? /* if it's not the last button show the button */
                  <CustomButton
                    icon="caretdown"
                    styleContainer={[styles.button,styles.itemButtonSpacing]}
                    styleLabel={styles.buttonText}
                    onPress={() => {
                      changeItemOrder(index, "down");
                    }}
                  />
                  :
                  <CustomButton
                    icon="caretdown"
                    styleContainer={[styles.button,styles.buttonInactive,styles.itemButtonSpacing]}
                    styleLabel={[styles.buttonText,styles.buttonTextInactive]}
                  />
                }

                {(index > 0) ? /* if it's not the first item show the active button */
                  <CustomButton
                    icon="caretup"
                    styleContainer={[styles.button,styles.itemButtonSpacing]}
                    styleLabel={styles.buttonText}
                    onPress={() => {
                      changeItemOrder(index, "up");
                    }}
                  />
                  :
                  <CustomButton
                    icon="caretup"
                    styleContainer={[styles.button,styles.buttonInactive,styles.itemButtonSpacing]}
                    styleLabel={[styles.buttonText,styles.buttonTextInactive]}
                  />
                }
                <CustomButton
                  icon="delete"
                  styleContainer={[styles.button,styles.buttonDanger,styles.itemButtonSpacing]}
                  styleLabel={[styles.buttonText,styles.buttonTextDanger]}
                  onPress={() => { confirmDeleteItem(currentItem.id) }}
                />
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


