import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useTranslation } from "react-i18next";
import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { BarChart } from "react-native-chart-kit";
import { styles } from "./ReportViewStyle";
import { AntDesign } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GoogleSignInComponent } from "../settings/GoogleSettingsView";



export function ReportView({
  paymentLog,
  resetPaymentLog,
  setPaymentLog,
}) {

  // Assign unique IDs to the salesData
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const [barChartWidth, setBarChartWidth] = useState(0);
  const [totalItemsSold, setTotalItemsSold] = useState(0);
  const [totalSales, setTotalSales] = useState(0);
  const [chartIncludePrice, setChartIncludePrice] = useState(false);
  const [chartData, setChartData] = useState({
    labels: [''],
    datasets: [{ data: [0] }],
  });

  useFocusEffect(
    useCallback(() => {
      updateBarChartWidth();
      parsePaymentLogToChartData();
    }, [paymentLog, chartIncludePrice, width]) // Add dependencies to ensure the latest values are used
  );

  const changBarChartValue = (setBarChartValue) => {
    if (setBarChartValue === undefined) {
      setChartIncludePrice(!chartIncludePrice);
    }
    else {
      setChartIncludePrice(setBarChartValue);
    }
    parsePaymentLogToChartData();
  }

  const parsePaymentLogToChartData = () => {
    let chartdata = [];
    if (!paymentLog || paymentLog.length === 0) {
      console.log("No payment log data available.");
      return;
    }

    // calulate total sales and items sold
    const totalSales = paymentLog.reduce((sum, sale) => sum + sale.totalSum, 0);
    setTotalSales(totalSales);
    const totalProductsSold = paymentLog.reduce((total, transaction) => {
      return total + transaction.cart.reduce((sum, product) => sum + product.amount, 0);
    }, 0);
    setTotalItemsSold(totalProductsSold);

    // iterate through the paymentLog
    paymentLog.forEach((item) => {
      item.cart.forEach((product) => {
        // check if the product already exists in the chartdata
        const existingProduct = chartdata.find((p) => p.name === product.name);
        let barValue = product.amount; // calculate the bar value
        if (chartIncludePrice) {
          barValue *= product.price; // multiply by price if chartIncludePrice is true
        }
        if (existingProduct) {
          existingProduct.amount += barValue; // increment the amount
        }
        else {
          chartdata.push({ name: product.name, amount: barValue }); // add new product with amount
        }
      })
    });

    // Iterate through the chartdata sorted by amount
    let sortedData = chartdata.sort((a, b) => a.amount - b.amount);
    let otherSum = 0;
    // remove items more than 14 and sum them up
    const limitBarChartItems = 14;
    if (sortedData.length > limitBarChartItems) {
      otherItems = sortedData.slice(0, sortedData.length - limitBarChartItems);
      otherSum = otherItems.reduce((sum, item) => sum + item.amount, 0);
      sortedData = sortedData.slice(sortedData.length - limitBarChartItems);
    }
    // add other items as last item of sorted data
    if (otherSum) {
      sortedData.unshift({ name: t("reportOtherItems"), amount: otherSum });
    }
    // Set highest first
    sortedData.reverse(); // reverse the order to have the highest value first

    setChartData({
      labels: sortedData.map((item) => item.name),
      datasets: [
        {
          data: sortedData.map((item) => item.amount),
        },
      ],
    });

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

  const updateBarChartWidth = () => {
    let newBarChartWidth = Math.floor(((width / 3) * 2) - 32); // 2/3 of the screen width minus some padding
    setBarChartWidth(newBarChartWidth);
  };

  return (
    <View style={styles.reportViewContainer}>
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
            width={barChartWidth}
            height={420}
            chartConfig={{
              backgroundColor: "#f0f0f0",
              backgroundGradientFrom: "#f0f0f0",
              backgroundGradientTo: "#f0f0f0",
              color: (opacity = 1) => `rgba(69, 127, 36, ${opacity})`,
              decimalPlaces: 0,
              barPercentage: 0.9, // Adjust bar spacing
            }}
            verticalLabelRotation={90}
            showValuesOnTopOfBars={true}
            fromZero={true}
            style={styles.barChart}
          />
          </TouchableOpacity>
        </View>
        {/* Total earnings */}
        <View style={styles.sidePanel}>
          <TouchableOpacity
              onPress={() => {
                changBarChartValue(true);
              }}
          >
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText1")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalSales} {t("checkoutTotalSumValue")}
            </Text>
          </View>
          </TouchableOpacity>
          <TouchableOpacity
              onPress={() => {
                changBarChartValue(false);
              }}
          >
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText3")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalItemsSold} {t("checkoutAmountText")}
            </Text>
          </View>
          </TouchableOpacity>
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

        <FlatList
          data={paymentLog}
          keyExtractor={(_, index) => index.toString()}
          scrollEnabled={false}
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
                style={styles.buttonDelete}
                onPress={() => handleDelete(index)}
              >
                  <AntDesign
                    style={[styles.buttonText, styles.buttonTextDanger]}
                    name="delete"
                    size={20}
                    color="#D60000"
                  />
              </TouchableOpacity>
            </View>
          )}
          ListHeaderComponent={
            <View style={styles.tableHeader}>
              <Text style={styles.bigCellHeader}>{t("itemList")}</Text>
              <Text style={styles.smallCellHeader}>{t("sheetColumnAmount")}</Text>
              <Text style={styles.smallCellHeader}>{t("sheetColumnPrice")}</Text>
              <Text style={styles.mediumCellHeader}>{t("sheetColumnDate")}</Text>
            </View>
          }
          ListFooterComponent={
            <View style={styles.tableBottom}>
              <Text style={styles.bigCellHeader}>{t("checkoutTotalSumText")}</Text>
              <Text style={styles.smallCellHeader}>{totalItemsSold}</Text>
              <Text style={styles.smallCellHeader}>
                {totalSales} {t("checkoutAmountCost")}
              </Text>
              <Text style={styles.mediumCellHeader}>{""}</Text>
            </View>
          }
        />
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
