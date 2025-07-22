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
  const [paymentLog, setPaymentLog] = useState([]);
  const { t } = useTranslation();

  const [childLock, setChildLock] = useState(false);
  const [childLockData, setChildLockData] = useState(null);

  useFocusEffect(
    useCallback(() => {
      checkChildLock();
      getPaymentLog();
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
    setPaymentLog(parsedLog); // Set the regular payment log for display
  };

  const resetPaymentLog = async () => {
    Alert.alert(t("resetReportWarningHeader"), t("resetReportWarningMessage"), [
      { text: t("resetPaymentCancel"), style: "cancel" },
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

  const totalSales = paymentLog.reduce((sum, sale) => sum + sale.totalSum, 0);

  const totalProductsSold = paymentLog.reduce((total, transaction) => {
    return total + transaction.cart.reduce((sum, product) => sum + product.amount, 0);
  }, 0);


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
          paymentLog={paymentLog}
          totalSales={totalSales}
          totalItemsSold={totalProductsSold}
          resetPaymentLog={resetPaymentLog}
          setPaymentLog={setPaymentLog} 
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
