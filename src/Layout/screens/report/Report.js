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

   const [egetBeloppLog, setEgetBeloppLog] = useState([]);
  const [regularPaymentLog, setRegularPaymentLog] = useState([]);

  useFocusEffect(
    useCallback(() => {
      checkChildLock();
    }, [])
  );

  const checkChildLock = async () => {
    const lockData = JSON.parse(await AsyncStorage.getItem("childLock"));
    setChildLockData(lockData);
 
    setChildLock(lockData?.status === "active");
  };

  const getPaymentLog = async () => {
   const storedLog = await AsyncStorage.getItem("PaymentLog");
     
        const parsedLog = storedLog ? JSON.parse(storedLog) : [];

        // Separate logs
        const egetBeloppLogs = parsedLog.filter(entry =>
          entry.cart.some(item => item.name === "Eget belopp")
        );

        const regularLogs = parsedLog.filter(entry =>
          !entry.cart.some(item => item.name === "Eget belopp")
        );

        setEgetBeloppLog(egetBeloppLogs);
        setRegularPaymentLog(regularLogs);
        setPaymentLog(regularLogs); // Set the regular payment log for display
  };

  useFocusEffect(
    useCallback(() => {
      getPaymentLog();
      getItems();
    }, [])
  );

  const resetPaymentLog = async () => {
    Alert.alert(t("resetReportWarningHeader"), t("resetReportWarningMessage"), [
      { text: "Avbryt", style: "cancel" },
      {
        text: t("settingDeliteAllItemBtnDelete"),
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("PaymentLog");
          setPaymentLog([]);
        },
      },
    ]);
  };

  const handleDeleteSale = async (index) => {
    const newLog = [...paymentLog];
    newLog.splice(index, 1);
    setPaymentLog(newLog);
    await AsyncStorage.setItem("PaymentLog", JSON.stringify(newLog));
  };

  const getItems = async () => {
    try {
      const items = await AsyncStorage.getItem("Items");
      const parsedItems = items ? JSON.parse(items) : [];
      const names = parsedItems.map((item) => item.name);
      setItems(names);
    } catch (error) {
      console.log("Error fetching items:", error);
    }
  };

  const totalSales = paymentLog.reduce((sum, sale) => sum + sale.totalSum, 0);

  const totalProductsSold = paymentLog.reduce((total, transaction) => {
    return total + transaction.cart.reduce((sum, product) => sum + product.amount, 0);
  }, 0);

  const getItemCounts = (paymentLog) => {
    const productSales = {};
    if (items.length) {
      items.forEach((item) => {
        productSales[item] = 0;
      });
    }
    paymentLog.forEach((transaction) => {
      transaction.cart.forEach((product) => {
        if (!productSales[product.name]) {
          productSales[product.name] = 0;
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
        {childLockData?.status === "active" && (
          <View style={styles.alertContainer}>
            <Text style={styles.alertText}>
              <AntDesign name="warning" size={20} color="white" /> {t("activeChildLockWarning")}
            </Text>
          </View>
        )}
        <ReportView
          salesData={paymentLog}
          totalSales={totalSales}
          totalItemsSold={totalProductsSold}
          amountOfEachItem={amountOfEachItem}
          resetPaymentLog={resetPaymentLog}
          items={items}
          onDeleteSale={handleDeleteSale}
          setSalesData={setPaymentLog} 
          setEgetBeloppLog={setEgetBeloppLog}
        />
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  alertContainer: {
    backgroundColor: "#000000",
    height: 30,
    justifyContent: "center",
  },
  alertText: {
    textAlign: "center",
    padding: 2,
    fontSize: 20,
    color: "white",
    backgroundColor: "#333",
  },
});
