import { StyleSheet } from 'react-native';
import { styles as commonStyles } from '../../../components/CommonStyle';
import merge from 'deepmerge';

const mergedStyles = merge(commonStyles, {

  checkoutContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f0f0',
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#DCDCDC",
    padding: 0,
    marginBottom: 4,
    marginTop: 4,
  },
  itemInnerContainer: {
    flexDirection: "row",
  },
  itemInnerContainerLeft: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 25,
    flex: 1,
  },
  itemInnerContainerRight: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modifyItemInCartButton: {
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    fontFamily: "Avenir",
    padding: 1,
    justifyContent: "center",
  },
  itemText: {
    fontSize: commonStyles.text.fontSize,
    padding: 10,
    paddingLeft: 0,
  },
  amountText: {
    fontSize: commonStyles.text.fontSize,
    margin: 10,
    marginLeft: 15,
    marginRight: 15,
  },
  onePriceContainer: {
    flexDirection: "row",
  },
  onePriceNameView: {
    marginRight: 14,
    flex: 8,
  },
  onePricePriceview: {
    flex: 1,
    marginRight: 20,
    width: 120,
  },
  onePriceButtonview: {
    flex: 2,
    justifyContent: "center",
    alignItems: "center",
  },
});

export const styles = StyleSheet.create(mergedStyles);