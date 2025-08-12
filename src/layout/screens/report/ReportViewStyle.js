
export const reportViewStyle = (context) => ({
  numberSection: {
    flex: 1,
    flexDirection: "column",
    marginTop: context.smallSpacing,
  },
  chart: {
    flex: 3,
    margin: 0,
  },
  sidePanel: {
    flexDirection: "row",
    flex: 1,
  },
  numberUnit: {
    backgroundColor: context.backgroundColorComplementary,
    padding: context.mediumSpacing,
    flex: 0.01,
    flexDirection: "column",
    justifyContent: "center",
    borderRadius: context.smallSpacing,
    margin: 0,
    marginRight: context.smallSpacing,
  },
  numberUnitFocus: {
    borderWidth: 1,
    borderColor: context.mainColor,
  },
  numberUnitHeader: {
    fontSize: context.fontSize,
    color: context.mainColor,
    fontFamily: context.headerFontFamily,
    textAlign: "center",
  },
  numberLayout: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center'
  },
  numberUnitNumber: {
    fontSize: context.headerFontSize * 1.5,
    fontWeight: "bold",
    color: context.mainColor,
    fontFamily: context.headerFontFamily,
    textAlign: "center",
  },
  barChart: {
    borderRadius: context.smallSpacing,
    backgroundColor: context.backgroundColor,
  },

  resetButtonContainer: {
    justifyContent: "center",
    marginVertical: context.mediumSpacing,
  },
  detailHeaderSection: {
  },
  listContainer: {
  },
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: context.mainColor,
    borderTopEndRadius: context.smallSpacing,
    borderTopStartRadius: context.smallSpacing,
  },
  bigCellHeader: {
    flex: 5,
    fontWeight: "bold",
    padding: context.smallSpacing,
    color: context.textColorInverted,
  },
  smallCellHeader: {
    flex: 1,
    fontWeight: "bold",
    padding: context.smallSpacing,
    color: context.textColorInverted,
    paddingLeft: 0,
    marginLeft: 0,
  },
  mediumCellHeader: {
    flex: 2,
    fontWeight: "bold",
    padding: context.smallSpacing,
    color: context.textColorInverted,
    paddingLeft: 0,
    marginLeft: 0,
  },
  tableBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: context.mainColor,
    borderEndEndRadius: context.smallSpacing,
    borderEndStartRadius: context.smallSpacing,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: context.backgroundColorComplementary,
  },
  bigCell: {
    flex: 5,
    padding: context.smallSpacing,
    borderRightWidth: 1,
    borderRightColor: context.backgroundColorComplementary,
    fontFamily: context.fontFineprintFamily,
    fontSize: context.fontFineprintSize,
  },
  smallCell: {
    flex: 1,
    padding: context.smallSpacing,
    borderRightWidth: 1,
    borderRightColor: context.backgroundColorComplementary,
    fontFamily: context.fontFineprintFamily,
    fontSize: context.fontFineprintSize,
  },
  mediumCell: {
    flex: 2,
    padding: context.smallSpacing,
    borderRightWidth: 1,
    borderRightColor: context.backgroundColorComplementary,
    fontFamily: context.fontFineprintFamily,
    fontSize: context.fontFineprintSize,
  },
  salesHeader: {
    marginTop: context.mediumSpacing,
    fontSize: context.headerFontSize,
    color: context.headerTextColor,
    fontFamily: context.headerFontFamily,
    textAlign: "center",
    marginBottom: context.mediumSpacing,
  },
});

