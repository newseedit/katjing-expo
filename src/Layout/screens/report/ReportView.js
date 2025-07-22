import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";
import { BarChart } from "react-native-chart-kit";
import { styles } from "./ReportViewStyle";
import { MaterialCommunityIcons, } from "@expo/vector-icons";
import Ionicons from "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GoogleSignInComponent } from "../settings/GoogleSettingsView";



export function ReportView({
  paymentLog,
  totalSales,
  totalItemsSold,
  resetPaymentLog,
  setPaymentLog,
}) {

  // Assign unique IDs to the salesData
  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  const [chartData, setChartData] = useState({
    labels: [''],
    datasets: [{ data: [0] }],
  });

  useEffect(() => {

    parsePaymentLogToChartData();

  }, []);

  const changBarChartValue = () => {
    console.log("Changing bar chart values");
  }

  const parsePaymentLogToChartData = () => {
    const chartdata = [];

    // iterate through the paymentLog
    paymentLog.forEach((item) => {
      item.cart.forEach((product) => {
        console.log("Product:", product);
          // check if the product already exists in the chartdata
          const existingProduct = chartdata.find((p) => p.name === product.name);
          const barValue = product.amount;
          if (existingProduct) {
            existingProduct.amount += barValue; // increment the amount
          }
          else {
            chartdata.push({ name: product.name, amount: barValue }); // add new product with amount
          }
      })
    });
    console.log("Chart Data:", chartdata);
    setChartData({
      labels: chartdata.map((item) => item.name),
      datasets: [
        {
          data: chartdata.map((item) => item.amount),
        },
      ],
    });



    /*
    setChartData({
      labels: [items.map((item) => item)],
      datasets: [
        {
          data: [Object.values(amountOfEachItem)],
        },
      ],
    });
    */

  }

  // Handle deletion of a sale entry
  const handleDelete = (id) => {
    Alert.alert(
      t("deletePurchaseConfirmationTitle"),
      t("deletePurchaseConfirmationText"),
      [
        { text: t("deletePurchaseConfirmationCancelButton"), style: "cancel" },
        {
          text: t("deletePurchaseConfirmationDeleteButton"),
          style: "destructive",
          onPress: async () => {
            const updatedData = paymentLog.filter((item, index) => index !== id);

            // Update state (via prop)
            setPaymentLog(updatedData);

            try {
              await AsyncStorage.setItem("PaymentLog", JSON.stringify(updatedData));
              console.log("Deleted item and updated AsyncStorage.");
            } catch (error) {
              console.error("Failed to update AsyncStorage:", error);
            }
          },
        },
      ]
    );
  };

  const resetdataPaymentLog = async () => {
    setPaymentLog([]);
    await AsyncStorage.removeItem("PaymentLog");
  };

  return (
    <View style={styles.container} nestedScrollEnabled={true}>
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={styles.header}>{t("reportHeader")}</Text>
      </View>

      {/* Chart and overview */}
      <View style={styles.numberSection}>
        {/* Bar Chart */}
        <View style={styles.chart}>
          <TouchableOpacity
            onPress={() => {
              changBarChartValue();
            }}
          >
          <BarChart
            data={chartData}
            width={(width / 3) * 2 - 56}
            height={456}
            chartConfig={{
              backgroundColor: "#f0f0f0",
              backgroundGradientFrom: "#f7f7f7",
              backgroundGradientTo: "#f7f7f7",
              color: (opacity = 1) => `rgba(69, 127, 36, ${opacity})`,
              decimalPlaces: 0,
            }}
            verticalLabelRotation={45}
            showValuesOnTopOfBars={true}
            fromZero={true}
            style={styles.chartBorder}
            yAxisInterval={1}
          />
          </TouchableOpacity>
        </View>
        {/* Total earnings */}
        <View style={styles.sidePanel}>
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText1")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalSales} {t("checkoutTotalSumValue")}
            </Text>
          </View>
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText3")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalItemsSold} {t("checkoutAmountText")}
            </Text>
          </View>
          {/*
          {bestProduct.count != 0 && (
            <View style={styles.numberUnit}>
              <Text style={styles.numberUnitHeader}>
                <MaterialCommunityIcons
                  name="cart-heart"
                  size={28}
                  color="#457F24"
                />
                {t("mostSoldItemText")}
              </Text>
              <Text style={styles.numberUnitNumber}>{bestProduct.name}!</Text>
            </View>
          )}

*/}
          <View>
            <View>
              <Text style={styles.salesHeader}>{t("settingHeaderGoogleInfo")}</Text>
            </View>
            <GoogleSignInComponent handleDeletePaymentLog={resetdataPaymentLog} />
          </View>


        </View>
      </View>

      {/* Sales details table */}
      <View style={styles.detailHeaderSection}>
        <Text style={styles.header}>{t("reportDetailHeader")}</Text>

      </View>
      <View style={styles.listContainer}>

        <View style={styles.tableHeader}>
          <Text style={styles.bigCellHeader}>{t("itemList")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnAmount")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnPrice")}</Text>
          <Text style={styles.mediumCellHeader}>{t("sheetColumnDate")}</Text>
        </View>
        <View >
          <FlatList
            data={paymentLog}
            keyExtractor={(_, index) => index.toString()}
            nestedScrollEnabled
            renderItem={({ item, index }) => (
              <View style={styles.row}>
                <Text style={styles.bigCell}>
                  {item.cart.map((product, idx) => (
                    <Text style={styles.cell} key={idx}>
                      {product.name} ({product.amount} x {product.price}) {" "}
                    </Text>
                  ))}
                </Text>
                <Text style={styles.smallCell}>
                  {item.cart.reduce((sum, product) => sum + product.amount, 0)}
                </Text>
                <Text style={styles.smallCell}>{item.totalSum}</Text>
                <Text style={styles.mediumCell}>{item.date}</Text>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(index)}
                >
                  <Ionicons name="trash" size={20} color="red" />
                </TouchableOpacity>
              </View>
            )}
          />
        </View>

        {/* Bottom row */}
        <View style={styles.tableBottom}>
          <Text style={styles.bigCellHeader}>{t("checkoutTotalSumText")}</Text>
          <Text style={styles.smallCellHeader}>{totalItemsSold}</Text>
          {/* Total earnings */}
          <Text style={styles.smallCellHeader}>
            {totalSales} {t("checkoutAmountCost")}
          </Text>
          <Text style={styles.mediumCellHeader}>{"-"}</Text>
        </View>
      </View>

      {/* Reset button */}
      <View style={styles.resetButtonContainer}>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            resetPaymentLog(), console.log("Reset button clicked");
          }}
        >
          <Text style={styles.resetButtonText}>{t("resetButtonText")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
