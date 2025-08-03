import {
  ScrollView,
  StatusBar,
  Text,
  View,
  Alert,
  StyleSheet,
} from "react-native";
import { useState, useCallback } from "react";
import { ReportView } from "./ReportView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
import { ActivityIndicator } from "react-native";
import { ChildUnlockComponent } from '../../../components/ChildUnlockComponent';

// Report page displaying data from the current paymentlog
export function Report(props) {
  const [paymentLog, setPaymentLog] = useState(null);
  const { t } = useTranslation();

  useFocusEffect(
    useCallback(() => {
      getPaymentLog();
    }, [])
  );

  const getPaymentLog = async () => {
    let storedLog = await AsyncStorage.getItem("PaymentLog");
    let parsedLog = storedLog ? JSON.parse(storedLog) : [];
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

  if (!paymentLog) {
    return (
      <ChildUnlockComponent>
        <View style={styles.reportCoontainer}>
          <ActivityIndicator size="large" color="#0f0f0f" />
          <Text>{t('reportLoadingPaymentLog')}</Text>
        </View>
      </ChildUnlockComponent>
    );
  } else {
    return (
      <ChildUnlockComponent>
        <ScrollView style={styles.reportCoontainer}>
          <ReportView
            paymentLog={paymentLog}
            resetPaymentLog={resetPaymentLog}
            setPaymentLog={setPaymentLog}
          />
        </ScrollView>
      </ChildUnlockComponent>
    );
  }
}

const styles = StyleSheet.create({
  reportCoontainer: {
    flex: 1,
    backgroundColor: "white",
  },
});
