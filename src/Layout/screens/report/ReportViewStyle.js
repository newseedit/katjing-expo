import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#ffffff",
  },
  header: {
    fontSize: 25,
    color: "#457F24",
    fontFamily: "Avenir",
  },
  numberSection: {
    width: "100vw",
    marginVertical: 16,
    flexDirection: "row",
    alignItems: 'flex-start',
    marginBottom: 24,
    backgroundColor: "#f7f7f7",
    borderRadius: 8,
  },
  buttons: {
    flexDirection: "row",
    columnGap: 8,
  },
  chart: {
    flex: 4,
    backgroundColor: "#f7f7f7",
    borderRadius: 8,
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  numberUnit: {
    backgroundColor: "#f7f7f7",
    padding: 20,
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: 'center',
    columnGap: 8,
    borderRadius: 8,
    marginTop: 24,
  },
  numberUnitHeader: {
    fontSize: 24,
    color: "#000",
    fontFamily: "Avenir",
  },
  numberUnitNumber: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#457F24",
    fontFamily: "Avenir",
  },
  chartBorder: {
    borderRadius: 8,
  },

  headerSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  refreshButton: {
    borderWidth: 1,
    borderColor: "#457F24",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    columnGap: 8,
  },
  refreshButtonText: {
    color: "#457F24",
  },
  resetButtonContainer: {
    justifyContent: "center",
    marginVertical: 32,
  },
  resetButton: {
    borderWidth: 1,
    borderColor: "red",
    borderRadius: 8,
    padding: 10,
    margin: "auto",
  },
  resetButtonText: {
    color: "red",
  },
  detailHeaderSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggleButton: {
    borderWidth: 1,
    borderColor: "#457F24",
    borderRadius: 8,
    padding: 10,
  },
  toggleButtonText: {
    color: "#457F24",
  },
  listContainer: {
    marginTop: 20,
    backgroundColor: "#fafafa",
    borderRadius: 8,
  },
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f0f0f0",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderTopEndRadius: 8,
    borderTopStartRadius: 8,
  },
  tableBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f0f0f0",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderEndEndRadius: 8,
    borderEndStartRadius: 8,
  },
  bigCellHeader: {
    flex: 1,
    fontWeight: "bold",
  },
  smallCellHeader: {
    flex: 0.4,
    fontWeight: "bold",
  },
  mediumCellHeader: {
    flex: 0.6,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  bigCell: {
    flex: 1,
  },
  smallCell: {
    flex: 0.4,
  },
  mediumCell: {
    flex: 0.6,
  },
});
