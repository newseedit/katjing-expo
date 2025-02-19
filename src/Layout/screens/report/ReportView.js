import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import React, { useState, useEffect } from "react";
import { AntDesign } from "@expo/vector-icons";
import { BarChart } from "react-native-chart-kit";
import { styles } from "./ReportViewStyle";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function ReportView({
  totalSales,
  salesData,
  totalItemsSold,
  refreshPaymentLog,
  resetPaymentLog,
}) {
  const [items, setItems] = useState([]);
  const [sortOrder, setSortOrder] = useState(true);

  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  // Getting items from asyncStorage to set as labels
  useEffect(() => {
    const getItems = async () => {
      const items = await AsyncStorage.getItem("Items");
      const parsedItems = items ? JSON.parse(items) : [];
      const names = parsedItems.map((item) => item.name);
      setItems(names);
    };
    getItems();
  }, []);

  // useEffect(() => {
  //   const datesLine = () => {
  //     const dates = salesData.map((purchase) => purchase.date);
  //     console.log('Original dates:', dates);  // Log the original dates for inspection
  
  //     // Replace commas with 'T' and remove any space after 'T'
  //     const fixedDates = dates.map((date) => date.replace(",", "T").replace(" ", ""));
  //     console.log('Fixed dates:', fixedDates);  // Log the corrected dates
  
  //     // Convert the corrected date strings to Date objects and sort them
  //     const sortedDates = fixedDates
  //       .map((date) => new Date(date)) // Convert to Date object
  //       .sort((a, b) => b - a); // Sort in descending order
  
  //     console.log("sorted dates:", sortedDates);
  //   };
  //   datesLine();
  // }, []);

  // Calculates how many of each item has been sold
  const getItemCounts = (salesData) => {
    const productSales = {};

    // Initialize all products with 0
    items.forEach((item) => {
      productSales[item] = 0;
    });

    // Update the counts based on sales data
    salesData.forEach((transaction) => {
      transaction.cart.forEach((product) => {
        productSales[product.name] += product.amount;
      });
    });

    return productSales;
  };
  const itemCounts = getItemCounts(salesData);

  const sortedSalesData = salesData.sort((a, b) => {
    // Format the date to replace the comma with a T for valid ISO format
    const formattedDateA = a.date.replace(",", "T").replace(" ", "");
    const formattedDateB = b.date.replace(",", "T").replace(" ", "");
  
    // Convert the formatted date strings into timestamps
    const timestampA = Date.parse(formattedDateA);
    const timestampB = Date.parse(formattedDateB);
  
    // Sort descending (newest first)
    return sortOrder ? timestampB - timestampA : timestampA - timestampB;
  });

  return (
    <View style={styles.container} nestedScrollEnabled={true}>
      {/* Header and sync button */}
      <View style={styles.headerSection}>
        <Text style={styles.header}>{t("reportHeader")}</Text>
        <TouchableOpacity
          onPress={() => {
            refreshPaymentLog(), console.log("Refreshed");
          }}
          style={styles.refreshButton}
        >
          <AntDesign name="sync" size={24} color={"#457F24"} />
          <Text style={styles.refreshButtonText}>Sync</Text>
        </TouchableOpacity>
      </View>

      {/* Chart and overview */}
      <View style={styles.numberSection}>
        {/* Bar Chart */}
        <View style={styles.chart}>
          <BarChart
            data={{
              labels: items.map((item) => item), // Product name
              datasets: [{ data: Object.values(itemCounts) }], // Amount sold
            }}
            width={(width / 3) * 2 - 48}
            height={456}
            chartConfig={{
              backgroundColor: "#f0f0f0",
              backgroundGradientFrom: "#f7f7f7",
              backgroundGradientTo: "#f7f7f7",
              color: (opacity = 1) => `rgba(69, 127, 36, ${opacity})`,
              decimalPlaces: 0,
            }}
            verticalLabelRotation={75}
            showValuesOnTopOfBars={true}
            fromZero={true}
            style={styles.chartBorder}
            yAxisInterval={1}
          />
        </View>

        {/* Side Cards */}
        {/* <View style={styles.sideCards}> */}
        {/* Total earnings */}
        {/* <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText1")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalSales} {t("checkoutTotalSumValue")}
            </Text>
          </View> */}
        {/* Amount sold */}
        {/* <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText3")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalItemsSold} {t("checkoutAmountText")}
            </Text>
          </View>
        </View> */}
      </View>

      {/* Toggle sort order button */}
      <TouchableOpacity
        style={styles.toggleButton}
        onPress={() => setSortOrder(!sortOrder)}
      >
        <Text style={styles.toggleButtonText}>
          {sortOrder ? "new to old" : "old to new"}
        </Text>
      </TouchableOpacity>

      {/* Sales details table */}
      <Text style={styles.header}>{t("reportDetailHeader")}</Text>
      <View style={styles.listContainer}>
        <View style={styles.tableHeader}>
          <Text style={styles.bigCellHeader}>{t("itemList")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnAmount")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnPrice")}</Text>
          <Text style={styles.mediumCellHeader}>{t("sheetColumnDate")}</Text>
          <Text style={styles.smallCellHeader}>
            {t("reportCustomerColumn")}
          </Text>
        </View>
        <FlatList
          data={sortedSalesData}
          nestedScrollEnabled={true}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.bigCell}>
                {/* Product name (amount x price) */}
                {item.cart.map((product) => (
                  <Text style={styles.cell} key={product.id}>
                    {product.name} ({product.amount} x {product.price}{" "}
                    {t("checkoutAmountCost")}),{" "}
                  </Text>
                ))}
              </Text>
              <Text style={styles.smallCell}>
                {/* How many products were purchases in total */}
                {item.cart.reduce(
                  (total, product) => total + product.amount,
                  0
                )}{" "}
                {t("checkoutAmountText")}
              </Text>
              <Text style={styles.smallCell}>
                {item.totalSum} {t("checkoutAmountCost")}
              </Text>
              <Text style={styles.mediumCell}>{item.date}</Text>
              <Text style={styles.smallCell}>{item.swishNumber}</Text>
            </View>
          )}
          ListFooterComponent={() => (
            // Bottom row
            <View style={styles.tableBottom}>
              <Text style={styles.bigCellHeader}>
                {t("checkoutTotalSumText")}
              </Text>
              <Text style={styles.smallCellHeader}>{"-"}</Text>
              {/* Total earnings */}
              <Text style={styles.smallCellHeader}>
                {totalSales} {t("checkoutAmountCost")}
              </Text>
              <Text style={styles.mediumCellHeader}>{"-"}</Text>
              <Text style={styles.smallCellHeader}>{"-"}</Text>
            </View>
          )}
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
