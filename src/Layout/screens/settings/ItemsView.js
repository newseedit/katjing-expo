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
import { createSpreadsheet, fetchSpreadsheetData, findSpreadsheetByName, uploadSpreadsheet, checkSheetExists, uploadSpreadsheetData, createNewSheet, getSheetName } from "../../../services/GoogleDrive";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { filterEmojis } from "../../../services/filterEmojis";
import { ToastKatjing } from "../../../services/Toast";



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
  const { login, accessToken, refreshAccessToken, logout } = useGoogleLogin();
  const [spreadsheetId, setSpreadsheetId] = useState(null);

  const handleLogin = async () => {
    console.log["accessToken", accessToken];
    // if user login is successful login save the accessToken to the local storage
    if (!accessToken) {
      await login();
    }
    else {
      handleOpenSpreadSheet(spreadsheetId);
    }
  };

  useEffect(() => {
    const loadSpreadsheet = async () => {
      if (!accessToken) return; // Wait for accessToken

      try {
        const storedSheetId = await AsyncStorage.getItem("spreadsheetId");

        if (storedSheetId) {
          setSpreadsheetId(storedSheetId); // Use existing sheet
        } else {
          // Check for an existing "katjing" spreadsheet
          const existingSheet = await findSpreadsheetByName("Katjing", accessToken);
          console.log("Existing Sheet:", existingSheet);

          if (existingSheet) {
            setSpreadsheetId(existingSheet.id);
            await AsyncStorage.setItem("spreadsheetId", existingSheet.id); // Save existing sheet ID
          } else {
            // Create a new spreadsheet
            const newSheetId = await createSpreadsheet(accessToken);
            if (newSheetId) {
              setSpreadsheetId(newSheetId);
              await AsyncStorage.setItem("spreadsheetId", newSheetId); // Save new sheet ID
            }
          }
        }
      } catch (error) {
        console.error("Error loading spreadsheet:", error);
      }
    };

    loadSpreadsheet();
  }, [accessToken]);


  const handleOpenSpreadSheet = async (spreadsheetId) => {
    if (spreadsheetId) {
      Linking.openURL(`https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`);
    }
  };

  const handleFetchSpreadSheet = async () => {
    if (spreadsheetId) {
      const data = await fetchSpreadsheetData(spreadsheetId, accessToken);

      if (data && data.length > 1) {
        const cartItems = data.slice(1).map((row, index) => ({
          id: index + 1, // Unique ID for React rendering
          name: row[0] || "Unknown Product", // Product Name
          price: row[1] ? Number(row[1]) : 0, // Convert Price to Number
        }));
        setCart(cartItems);
      }
      else {
        console.log("No data in the spreadsheet");
      }

    }
  };


  const handleUploadSpreadSheet = async () => {
    const sheetName = "Försaljning Rapport";
    try {
      if (spreadsheetId) {
          const sheetExists = await checkSheetExists(spreadsheetId, sheetName, accessToken);
          if (!sheetExists) {
            await createNewSheet(spreadsheetId, sheetName, accessToken);
          }
      
              const paymentLog = await getPaymentLog();
              if (!paymentLog) {
                ToastKatjing(t('googleSheetToastEmptyStorage'));
                return false;
              }

              console.log("Payment Log Item:", paymentLog);
              const newSheet = await uploadSpreadsheetData(spreadsheetId, sheetName, paymentLog, accessToken);
              console.log("New Sheet:", newSheet);
              if (newSheet) {
                // everything went well, save the sheet id and last synced date
                const sheetData = {
                  accessToken: accessToken,
                  refreshToken: refreshToken,
                  sheetId: newSheet,
                  lastSynced: new Date(),
                };
                // save the sheet data to local storage for reference
                await AsyncStorage.setItem("SheetData", JSON.stringify(sheetData));
                AsyncStorage.removeItem('PaymentLog');
              }
              else {
                ToastKatjing(t('googleSheetAddError'));
              }
              }
            
            
        } catch (error) {
      console.log(error);
      ToastKatjing(t('googleSheetNoAccess'));
    }
  };

  const getPaymentLog = async () => {
    const paymentLog = JSON.parse(await AsyncStorage.getItem('PaymentLog'));
    console.log("Payment Log:", paymentLog);
    if (paymentLog) {
      // set headers in first row
      let jsonData = [];
      jsonData.push([
        t('sheetColumnId'),
        t('sheetColumnName'),
        t('sheetColumnPrice'),
        t('sheetColumnAmount'),
        t('sheetColumnPaid'),
        t('sheetColumnDate'),
      ]);

      // insert the payment data into the array
      paymentLog.forEach(entry => {
        entry.cart.forEach((item, itemIndex, arr) => {
          let rowItem = [
            item.id,
            filterEmojis(item.name),
            item.price,
            item.amount,
            '',
            '',
          ];
          jsonData.push(rowItem);
          if ((itemIndex + 1) == arr.length) {
            // last row is a sum row
            let rowItem = [
              '',
              t('sheetColumnSum'),
              '',
              '',
              entry.totalSum,
              entry.date,
            ];
            jsonData.push(rowItem);
          }
        });
      });
      return jsonData;
    } else {
      return null;
    }
  };

  const handleAppendPaymentLog = async () => {
    try {
      const paymentLog = await getPaymentLog();
      if (!paymentLog) {
        ToastKatjing(t('googleSheetToastEmptyStorage'));
        return;
      }
  
      const newData = paymentLog.flatMap(entry => {
        return entry.cart.map(item => [
          item.id,
          filterEmojis(item.name),
          item.price,
          item.amount,
          '',  // Empty for "Paid" column
          '',  // Empty for "Date" column
        ]);
      });
  
      // Append data to the "PaymentLog" sheet
      await appendDataToSpreadsheet(spreadsheetId, 'PaymentLog', newData, accessToken);
  
      // Optionally, update the last sync time
      setLastSynced(new Date().toLocaleString());
      ToastKatjing(t('googleSheetToastSuccess'));
    } catch (error) {
      console.log(error);
      ToastKatjing(t('googleSheetNoAccess'));
    }
  };

  const handleLogout = async () => {
    await logout();
    await AsyncStorage.removeItem("spreadsheetId");
    setSpreadsheetId(null);
  };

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

  function deleteItemId(key) {
    const id = key
    setCart(cart.filter((item) => item.id !== id))
  }

  return (

    <View style={styles({ checkDimension: checkDimension }).addItemsContainer}>
      <View style={styles({ checkDimension: checkDimension }).googleViewContainer}>
        <Text>{t('googleSettingsInfoTextProduct')}</Text>
        {accessToken ? (
          <View style={styles({ checkDimension: checkDimension }).googleButtonContainer}>
            <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { handleOpenSpreadSheet(spreadsheetId); }}>
              <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("openSpreadsheet")}</Text>
            </TouchableOpacity>
            <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
            <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { handleFetchSpreadSheet(); }}>
              <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("fetchspreadsheetData")}</Text>
            </TouchableOpacity>
            <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
            <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { handleLogout(); }}>
              <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("googleSignoutBtn")}</Text>
            </TouchableOpacity>
            <View style={styles({ checkDimension: checkDimension }).googleButtonSpace}></View>
            <TouchableOpacity style={styles({ checkDimension: checkDimension }).googleButton} onPress={() => { handleUploadSpreadSheet(); }}>
              <Text style={styles({ checkDimension: checkDimension }).googleButtonText}>{t("googleUploadBtn")}</Text>
            </TouchableOpacity>

          </View>
        ) : (
          <TouchableOpacity
            style={styles({ checkDimension: checkDimension }).loggInBtn}
            onPress={handleLogin}
          >
            <Text style={styles({ checkDimension: checkDimension }).loggInBtnText}>
              {t("googleSignInBtn")}
            </Text>
          </TouchableOpacity>
        )}
      </View>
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
                placeholder={"\uD83C\uDF6B" + t("addItemTextPlaceholder1")}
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


