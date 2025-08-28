import {
  ScrollView,
  Text,
  View,
  Alert,
  SafeAreaView,
} from "react-native";
import {
  useState,
  useCallback,
  useContext,
} from "react";
import { ReportView } from "./ReportView";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/native";
import { ActivityIndicator } from "react-native";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";

// Report page displaying data from the current paymentlog
export function Report(props) {
  const [paymentLog, setPaymentLog] = useState(null);
  const { t } = useTranslation();

  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(reportStyle, themeSettings);

  useFocusEffect(
    useCallback(() => {
      console.log("Report useFocusEffect");
      getPaymentLog();
    }, [])
  );

  const getPaymentLog = async () => {
    let storedLog = await AsyncStorage.getItem("PaymentLog");
    let parsedLog = storedLog ? JSON.parse(storedLog) : [];
    setPaymentLog(parsedLog); // Set the regular payment log for display
  };

  if (!paymentLog) {
    return (
      <View style={styles.pageContainer}>
        <View style={[styles.loadingCoontainer]}>
          <ActivityIndicator size="large" color="#0f0f0f" />
          <Text>{t('reportLoadingPaymentLog')}</Text>
        </View>
      </View>
    );
  } else {
    return (
      <View style={styles.container}>
        <SafeAreaView style={styles.container}>
          <ScrollView
            style={styles.reportCoontainer}
            contentContainerStyle={{ paddingBottom: 64 }} // Add extra space at the end
          >
            <ReportView
              paymentLog={paymentLog}
              setPaymentLog={setPaymentLog}
            />
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }
}

const reportStyle = (context) => ({
  container: {
    flex: 1,
    backgroundColor: context.backgroundColor,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  
  },
  reportCoontainer: {
    flex: 1,
    padding: context.smallSpacing,
  },
});
