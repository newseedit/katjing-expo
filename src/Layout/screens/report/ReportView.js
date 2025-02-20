import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import { BarChart } from "react-native-chart-kit";
import { styles } from "./ReportViewStyle";
import { MaterialCommunityIcons, Fontisto } from "@expo/vector-icons";

export function ReportView({
  salesData,
  totalSales,
  totalItemsSold,
  amountOfEachItem,
  resetPaymentLog,
  items,
}) {
  const [sortOrder, setSortOrder] = useState(true);
  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  // // Calculates how many of each item has been sold
  // const getItemCounts = (salesData) => {
  //   const productSales = {};

  //   // Initialize only if items exist
  //   if (items.length) {
  //     // Initialize all products with 0
  //     items.forEach((item) => {
  //       productSales[item] = 0;
  //     });
  //   }

  //   // Update the counts based on sales data
  //   salesData.forEach((transaction) => {
  //     transaction.cart.forEach((product) => {
  //       if (!productSales[product.name]) {
  //         productSales[product.name] = 0; // Ensure it exists
  //       }
  //       productSales[product.name] += product.amount;
  //     });
  //   });

  //   return productSales;
  // };
  // const amountOfEachItem = getItemCounts(salesData);

  // Table order toggle (new to old, old to new)
  const sortedSalesData = [...salesData].sort((a, b) => {
    // Format the date to replace the comma with a T for valid ISO format
    const formattedDateA = a.date.replace(",", "T").replace(" ", "");
    const formattedDateB = b.date.replace(",", "T").replace(" ", "");

    // Convert the formatted date strings into timestamps
    const timestampA = Date.parse(formattedDateA);
    const timestampB = Date.parse(formattedDateB);

    // Sort descending (newest first)
    return sortOrder ? timestampB - timestampA : timestampA - timestampB;
  });

  const bestProduct = Object.entries(amountOfEachItem).reduce(
    (max, [name, count]) => (count > max.count ? { name, count } : max),
    { name: "-", count: 0 }
  );

  console.log("bestProduct:", bestProduct);

  return (
    <View style={styles.container} nestedScrollEnabled={true}>
      {/* Header and sync button */}
      <View style={styles.headerSection}>
        <Text style={styles.header}>{t("reportHeader")}</Text>
      </View>

      {/* Chart and overview */}
      <View style={styles.numberSection}>
        {/* Bar Chart */}
        <View style={styles.chart}>
          <BarChart
            data={{
              labels: items.map((item) => item),
              datasets: [{ data: Object.values(amountOfEachItem) }],
            }}
            width={(width / 3) * 2 - 56}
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
        {/* Total earnings */}
        <View style={styles.sidePanel}>
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText1")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalSales} {t("checkoutTotalSumValue")}
            </Text>
          </View>
          {/* <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText3")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalItemsSold} {t("checkoutAmountText")}
            </Text>
          </View> */}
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
        </View>
      </View>

      {/* Sales details table */}
      <View style={styles.detailHeaderSection}>
        <Text style={styles.header}>{t("reportDetailHeader")}</Text>
        {/* Toggle sort order button */}
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={() => setSortOrder(!sortOrder)}
        >
          {sortOrder ? (
            // Newest to oldest
            <MaterialCommunityIcons
              name="sort-calendar-descending"
              size={24}
              color="#457F24"
            />
          ) : (
            // Oldest to newest
            <MaterialCommunityIcons
              name="sort-calendar-ascending"
              size={24}
              color="#457F24"
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.listContainer}>
        <View style={styles.tableHeader}>
          <Text style={styles.bigCellHeader}>{t("itemList")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnAmount")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnPrice")}</Text>
          <Text style={styles.mediumCellHeader}>{t("sheetColumnDate")}</Text>
        </View>
        <ScrollView style={styles.listScrollView}>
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
              </View>
            )}
          />
        </ScrollView>
        {/* Bottom row */}
        <View style={styles.tableBottom}>
          <Text style={styles.bigCellHeader}>{t("checkoutTotalSumText")}</Text>
          <Text style={styles.smallCellHeader}>{"-"}</Text>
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
