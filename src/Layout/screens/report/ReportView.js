import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { BarChart } from "react-native-chart-kit";
import { styles } from "./ReportViewStyle";

export function ReportView({
  totalSales,
  salesData,
  totalItemsSold,
  refreshPaymentLog,
  resetPaymentLog,
}) {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  // Calculates how many of each item has been sold
  const getItemCounts = (salesData) => {
    const itemCounts = {};

    salesData.forEach((entry) => {
      entry.cart.forEach((item) => {
        if (itemCounts[item.name]) {
          itemCounts[item.name]++;
        } else {
          itemCounts[item.name] = 1;
        }
      });
    });

    return itemCounts;
  };
  const itemCounts = getItemCounts(salesData);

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
              labels: Object.keys(itemCounts), // Product name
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
          />
        </View>

        {/* Side Cards */}
        <View style={styles.sideCards}>
          {/* Total earnings */}
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText1")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalSales}
              {t("checkoutTotalSumValue")}
            </Text>
          </View>
          {/* Amount sold */}
          <View style={styles.numberUnit}>
            <Text style={styles.numberUnitHeader}>{t("reportText3")}</Text>
            <Text style={styles.numberUnitNumber}>
              {totalItemsSold} {t("checkoutAmountText")}
            </Text>
          </View>
        </View>
      </View>

      {/* Sales details table */}
      <Text style={styles.header}>{t("reportDetailHeader")}</Text>
      <View style={styles.listContainer}>
        <View style={styles.tableHeader}>
          <Text style={styles.bigCellHeader}>{t("itemList")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnAmount")}</Text>
          <Text style={styles.smallCellHeader}>{t("sheetColumnPrice")}</Text>
          <Text style={styles.mediumCellHeader}>{t("sheetColumnDate")}</Text>
          <Text style={styles.smallCellHeader}>{t("reportCustomerColumn")}</Text>
        </View>
        <FlatList
          data={salesData}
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
                {/* How many products were purchades in total */}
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
