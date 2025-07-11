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
  salesData,
  totalSales,
  totalItemsSold,
  amountOfEachItem,
  resetPaymentLog,
  items,
  setSalesData,
  setEgetBeloppLog,
}) {

  // Assign unique IDs to the salesData
  const [sortOrder, setSortOrder] = useState(true);
  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  const [chartData, setChartData] = useState({
  labels: ['Start'],
  datasets: [{ data: [0] }],
});

useEffect(() => {
  // Add rest of data after short delay
  setTimeout(() => {
    setChartData({
      labels: ['Start', ...items.map((item) => item)],
      datasets: [{ data: [0, ...Object.values(amountOfEachItem)] }],
    });
  }, 1000);
}, []);

  // Sort salesData based on date
  const sortedSalesData = [...salesData].sort((a, b) => {
    const formattedDateA = a.date.replace(",", "T").replace(" ", "");
    const formattedDateB = b.date.replace(",", "T").replace(" ", "");
    const timestampA = Date.parse(formattedDateA);
    const timestampB = Date.parse(formattedDateB);
    return sortOrder ? timestampB - timestampA : timestampA - timestampB;
  });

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
            const updatedData = salesData.filter((item, index) => index !== id);

            // Update state (via prop)
            setSalesData(updatedData);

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
    setSalesData([]);
    await AsyncStorage.removeItem("PaymentLog");
  };


  const handleToggle = () => {
    setSortOrder((prev) => !prev);
  };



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
              labels: ['Start', ...items.map((item) => item)],
              datasets: [
                {
                  data: [0, ...Object.values(amountOfEachItem)],
                },
              ],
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
            verticalLabelRotation={45}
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
          {/* <View style={styles.toggleButton}>
          <TouchableOpacity onPress={handleToggle}>
            {sortOrder ? (
              <MaterialCommunityIcons
                name="sort-calendar-descending"
                size={24}
                color="#457F24"
              />
            ) : (
              <MaterialCommunityIcons
                name="sort-calendar-ascending"
                size={24}
                color="#457F24"
              />
            )}
          </TouchableOpacity>
        </View> */}

        </View>
        <View >
          <FlatList
            data={sortedSalesData}
            keyExtractor={(_, index) => index.toString()}
            nestedScrollEnabled
            renderItem={({ item, index }) => (
              <View style={styles.row}>
                <Text style={styles.bigCell}>
                  {item.cart.map((product, idx) => (
                    <Text style={styles.cell} key={idx}>
                      {product.name} ({product.amount} x {product.price}),{" "}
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
