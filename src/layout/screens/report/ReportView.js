import React, {
  useState,
  useCallback,
  useContext,
  useEffect
} from "react";
import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  Pressable,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/native";
import { BarChart } from "react-native-chart-kit";
import { reportViewStyle } from "./ReportViewStyle";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";

export function ReportView({
  paymentLog,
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

  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(reportViewStyle, themeSettings);

  useEffect(() => {
    parsePaymentLogToChartData();
  }, [paymentLog, chartIncludePrice]);

  useFocusEffect(
    useCallback(() => {
      parsePaymentLogToChartData();
    }, [paymentLog, chartIncludePrice]) // Add dependencies to ensure the latest values are used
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
      setChartData({
        labels: [''],
        datasets: [{ data: [0] }],
      });
      setTotalItemsSold(0);
      setTotalSales(0);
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
    let otherItems = [];
    // based on chart size limit the number of visible items
    const limitBarChartItems = (barChartWidth < 400) ? 5 : 14;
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

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{t("reportHeader")}</Text>


      {/* Bar Chart */}
      <View
        style={styles.chart}
        onLayout={(event) => {
          const { width } = event.nativeEvent.layout;
          console.log("BarChart width:", width);
          setBarChartWidth(width);
        }}

      >
        <Pressable
          onPress={() => {
            changBarChartValue();
          }}
        >
          <BarChart
            data={chartData}
            width={barChartWidth}
            height={420}
            chartConfig={{
              backgroundColor: themeSettings.backgroundColorComplementary,
              backgroundGradientFrom: themeSettings.backgroundColorComplementary,
              backgroundGradientTo: themeSettings.backgroundColorComplementary,
              color: (opacity = 1) => themeSettings.mainColor,
              decimalPlaces: 0,
              barPercentage: 0.9, // Adjust bar spacing
            }}
            verticalLabelRotation={90}
            showValuesOnTopOfBars={true}
            fromZero={true}
            style={styles.barChart}
          />
        </Pressable>
      </View>

      {/* Chart and overview */}
      <View style={styles.numberSection}>
        {/* Total earnings */}
        <View style={styles.sidePanel}>
          <Pressable
            onPress={() => {
              changBarChartValue(true);
            }}
          >
            <View style={[styles.numberUnit, (chartIncludePrice ? styles.numberUnitFocus : {})]}>
              <Text style={styles.numberUnitHeader}>{t("reportText1")}</Text>
              <Text style={styles.numberUnitNumber}>
                {totalSales} {t("checkoutTotalSumValue")}
              </Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => {
              changBarChartValue(false);
            }}
          >
            <View style={[styles.numberUnit, (!chartIncludePrice ? styles.numberUnitFocus : {})]}>
              <Text style={styles.numberUnitHeader}>{t("reportText3")}</Text>
              <Text style={styles.numberUnitNumber}>
                {totalItemsSold} {t("checkoutAmountText")}
              </Text>
            </View>
          </Pressable>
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
              <Text style={styles.smallCell}>{item.totalSum}</Text>
              <Text style={styles.mediumCell}>{item.date}</Text>
            </View>
          )}
          ListHeaderComponent={
            <View style={styles.tableHeader}>
              <Text style={styles.bigCellHeader}>{t("itemList")}</Text>
              <Text style={styles.smallCellHeader}>{t("sheetColumnPrice")}</Text>
              <Text style={styles.mediumCellHeader}>{t("sheetColumnDate")}</Text>
            </View>
          }
          ListFooterComponent={
            <View style={styles.tableBottom}>
              <Text style={styles.bigCellHeader}>{t("checkoutTotalSumText")}</Text>
              {/* SWAP: Intentional swap of medium and small cell to make more room for sum */}
              <Text style={styles.mediumCellHeader}>
                {totalSales} {t("checkoutAmountCost")}
              </Text>
              <Text style={styles.smallCellHeader}>{""}</Text>
              {/* /SWAP: End of swap of columns */}
            </View>
          }
        />
      </View>
    </View>
  );
}
