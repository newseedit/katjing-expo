import { StyleSheet } from 'react-native';
import { styles as commonStyles } from '../../../components/CommonStyle';
import merge from 'deepmerge';

const mergedStyles = merge(commonStyles, {
  reportViewContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  headerSection: {
  },
  numberSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  chart: {
    flex: 2,
    margin: 0,
    marginRight: 16,
  },
  sidePanel: {
    flexDirection: "column",
    flex: 1,
  },
  numberUnit: {
    backgroundColor: "#f0f0f0",
    padding: 16,
    flex: 0.01,
    flexDirection: "column",
    justifyContent: "center",
    borderRadius: 8,
    margin: 0,
    marginBottom: 16,
  },
  numberUnitHeader: {
    fontSize: 20,
    color: "#000",
    fontFamily: "Avenir",
    textAlign: "center",
  },
  numberLayout: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center'
  },
  numberUnitNumber: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#457F24",
    fontFamily: "Avenir",
    textAlign: "center",
  },
  barChart: {
    borderRadius: 8,
    backgroundColor: "#ffffff",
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
    marginBottom: 24,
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
  listScrollView: {
    
  },
  listContainer: {
    backgroundColor: "#fafafa",
    borderRadius: 8,
  },
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f0f0f0",
    borderTopEndRadius: 8,
    borderTopStartRadius: 8,
  },
  tableBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f0f0f0",
    borderEndEndRadius: 8,
    borderEndStartRadius: 8,
  },
  bigCellHeader: {
    flex: 1,
    fontWeight: "bold",
    padding: 6,
  },
  smallCellHeader: {
    flex: 0.4,
    fontWeight: "bold",
    padding: 6,
    paddingLeft: 0,
    marginLeft: 0,
  },
  mediumCellHeader: {
    flex: 0.6,
    fontWeight: "bold",
    padding: 6,
    paddingLeft: 0,
    marginLeft: 0,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  bigCell: {
    flex: 1,
    padding: 6,
    borderRightWidth: 1,
    borderRightColor: "#eee",
  },
  smallCell: {
    flex: 0.4,
    padding: 6,
    borderRightWidth: 1,
    borderRightColor: "#eee",
  },
  mediumCell: {
    flex: 0.6,
    padding: 6,
    borderRightWidth: 1,
    borderRightColor: "#eee",
  },
  alertContainer: {
    color: "black",
    height: 30,
    backgroundColor: "#333",
    flex: 1,
  },
  salesHeader: {
    marginTop: 18,
    fontSize: 20,
    color: "#457F24",
    fontFamily: "Avenir",
    textAlign: "center",
    marginBottom: 16,
  },
});

export const styles = StyleSheet.create(mergedStyles);
