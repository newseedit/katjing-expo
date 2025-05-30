import {
  ScrollView,
  StatusBar,
  Text,
  View,
  Alert,
  StyleSheet,
} from "react-native";
import { Header } from "../../../components/Header";
import { useState, useCallback } from "react";
import { ReportView } from "./ReportView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/native";
import { ChildLock } from "../settings/childLock";
import { AntDesign } from "@expo/vector-icons";

// Report page displaying data from the current paymentlog
export function Report(props) {
  const [showModal, setShowModal] = useState(false);
  const [paymentLog, setPaymentLog] = useState([]);
  const [items, setItems] = useState([]);
  const { t } = useTranslation();

  const [childLock, setChildLock] = useState(false);
  const [childLockData, setChildLockData] = useState(null);

  useFocusEffect(
    useCallback(() => {
      checkChildLock();
    }, [])
  );

  const checkChildLock = async () => {
    const lockData = JSON.parse(await AsyncStorage.getItem("childLock"));
    setChildLockData(lockData);
    if (lockData?.status === "active") {
      setChildLock(true);
      console.log("child lock true");
    } else {
      setChildLock(false);
      console.log("child lock fasle");
    }
  };

  // Function to fetch paymentlog from asyncStorage
  const getPaymentLog = async () => {
    const storedLog = await AsyncStorage.getItem("PaymentLog");
    const parsedLog = storedLog ? JSON.parse(storedLog) : [];
    setPaymentLog(parsedLog);
    console.log("new paymentlog:", parsedLog.length);
  };

  // Fetch data when screen is focused
  useFocusEffect(
    useCallback(() => {
      getPaymentLog();
      getItems();
    }, [])
  );

  // Deletes the current paymentlog COMPLETELY
  const resetPaymentLog = async () => {
    // Sends an alert to warn the user that this step connot be undone
    Alert.alert(t("resetReportWarningHeader"), t("resetReportWarningMessage"), [
      { text: "Avbryt", style: "cancel" },
      {
        text: t("settingDeliteAllItemBtnDelete"),
        style: "destructive",
        onPress: async () => {
          // Removes paymentlog from asyncStorage
          await AsyncStorage.removeItem("PaymentLog");
          // Reset the state
          setPaymentLog([]);
          console.log("Paymentlog removed");
        },
      },
    ]);
  };

  // Getting items from asyncStorage to set as labels
  const getItems = async () => {
    try {
      const items = await AsyncStorage.getItem("Items");
      const parsedItems = items ? JSON.parse(items) : [];
      const names = parsedItems.map((item) => item.name);
      setItems(names);
      console.log("Updated items:", names);
    } catch (error) {
      console.log("Error fetching items:", error);
    }
  };

  // Total sales (kr)
  const totalSales = paymentLog.reduce((sum, sale) => sum + sale.totalSum, 0);

  // Total items sold
  const totalProductsSold = paymentLog.reduce((total, transaction) => {
    return (
      total + transaction.cart.reduce((sum, product) => sum + product.amount, 0)
    );
  }, 0);

  // Calculates how many of each item has been sold
  const getItemCounts = (paymentLog) => {
    const productSales = {};

    // Initialize only if items exist
    if (items.length) {
      // Initialize all products with 0
      items.forEach((item) => {
        productSales[item] = 0;
      });
    }

    // Update the counts based on sales data
    paymentLog.forEach((transaction) => {
      transaction.cart.forEach((product) => {
        if (!productSales[product.name]) {
          productSales[product.name] = 0; // Ensure it exists
        }
        productSales[product.name] += product.amount;
      });
    });

    return productSales;
  };
  const amountOfEachItem = getItemCounts(paymentLog);

  if (childLock) {
    return (
      <ChildLock
        childLockData={childLockData}
        setChildLock={setChildLock}
        setChildLockData={setChildLockData}
      />
    );
  } else {
    return (
      <ScrollView>
        <StatusBar hidden={true} />
        {/* <Header
          navigation={props.navigation}
          showModal={showModal}
          setShowModal={setShowModal}
        ></Header> */}
        {childLockData?.status === "active" ? (
          <View style={styles.alertContainer}>
            <Text
              style={{
                textAlign: "center",
                padding: 2,
                fontSize: 20,
                color: "white",
                backgroundColor: "#333",
              }}
            >
              <AntDesign name="warning" size={20} color={"white"} />{" "}
              {t("activeChildLockWarning")}
            </Text>
          </View>
        ) : null}
        <ReportView
          salesData={paymentLog}
          totalSales={totalSales}
          totalItemsSold={totalProductsSold}
          amountOfEachItem={amountOfEachItem}
          resetPaymentLog={resetPaymentLog}
          items={items}
        />
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  alertContainer: {
    backgrundcolor: "#000000",
    height: 30,
    flex: 1,
  },
});
