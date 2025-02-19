import { ScrollView, StatusBar, Text, View, Alert } from "react-native";
import { Header } from "../../../components/Header";
import { useState, useEffect } from "react";
import { ReportView } from "./ReportView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";

// Report page displaying data from the current paymentlog
export function Report(props) {
  const [showModal, setShowModal] = useState(false);
  const [paymentLog, setPaymentLog] = useState([]);

  const { t } = useTranslation();

  // Fetch paymentlog on mount
  useEffect(() => {
    getPaymentLog();
    console.log("current paymentlog", paymentLog);
  }, []);

  // Function to fetch paymentlog from asyncStorage
  const getPaymentLog = async () => {
    const storedLog = await AsyncStorage.getItem("PaymentLog");
    const parsedLog = storedLog ? JSON.parse(storedLog) : [];
    setPaymentLog(parsedLog);
    console.log("new paymentlog:", parsedLog);
  };

  // Update the paymentlog state by calling getPaymentLog again
  const refreshPaymentLog = () => {
    getPaymentLog();
  };

  // Deletes the current paymentlog COMPLETELY 
  const resetPaymentLog = async () => {
    // Sends an alert to warn the user that this step connot be undone
    Alert.alert(t("resetReportWarningHeader"), t("resetReportWarningMessage"), [
      { text: "Avbryt", style: "cancel" },
      {
        text: t('settingDeliteAllItemBtnDelete'),
        style: "destructive",
        onPress: async () => {
          // Removes paymentlog from asyncStorage
          await AsyncStorage.removeItem("PaymentLog");
          // Reset the state
          setPaymentLog([]);
          console.log('Paymentlog removed')
        },
      },
    ]);
  };

  // Total sales (kr)
  const totalSales = paymentLog.reduce((sum, sale) => sum + sale.totalSum, 0);

  // Total items sold
  const totalProductsSold = paymentLog.reduce((total, transaction) => {
    return (
      total + transaction.cart.reduce((sum, product) => sum + product.amount, 0)
    );
  }, 0);

  return (
    <ScrollView>
      <StatusBar hidden={true} />
      <Header
        navigation={props.navigation}
        showModal={showModal}
        setShowModal={setShowModal}
      ></Header>
      <ReportView
        totalSales={totalSales}
        salesData={paymentLog}
        totalItemsSold={totalProductsSold}
        refreshPaymentLog={refreshPaymentLog}
        resetPaymentLog={resetPaymentLog}
      />
    </ScrollView>
  );
}
