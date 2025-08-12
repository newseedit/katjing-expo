
export const checkoutViewStyle = (context) => ({

  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: context.backgroundColorComplementary,
    padding: 0,
    paddingBottom: context.smallSpacing / 2,
    paddingTop: context.smallSpacing / 2,
  },
  itemInnerContainer: {
    flexDirection: "row",
  },
  itemInnerContainerLeft: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: context.smallSpacing,
    flex: 1,
  },
  itemInnerContainerRight: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemText: {
    fontSize: context.fontSize,
    padding: context.smallSpacing,
    paddingLeft: 0,
  },
  amountText: {
    fontSize: context.fontSize,
    padding: context.smallSpacing,
  },
  onePriceContainer: {
    flexDirection: "row",
  },
  onePriceNameView: {
    marginRight: context.smallSpacing,
    flex: 80,
  },
  onePricePriceView: {
    flex: 20,
    marginRight: context.smallSpacing,
  },
  onePriceButtonView: {
    flex: 1,
    minWidth: context.fontSize * 3,
  },
});

