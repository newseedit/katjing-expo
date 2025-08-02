import { StyleSheet } from 'react-native';
import { styles as commonStyles } from '../../../components/CommonStyle';
import merge from 'deepmerge';

const mergedStyles = merge(commonStyles, {

  checkoutContainer: {
    flex: 1,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    display: "flex",
    borderBottomWidth: 1,
    borderColor: "#DCDCDC",
    padding: 2,

  },
  itemInnerContainer: {
    flexDirection: "row",
  },
  itemScrollView: {
    flexGrow: 0,
    borderTopWidth: 0,
    borderBottomWidth: 0,
    borderColor: "black",
    marginBottom: 10,
    minHeight: 300,
  },
  headerTotalSum: {
    fontSize: 30,
    width: "auto",
    color: "#457F24",
    marginTop: 10,
    textAlign: "right",
    fontFamily: "Avenir",
  },
  itemText: {
    fontSize: 20,
    padding: 10,
    paddingLeft: 0,
    fontFamily: "Avenir",
  },
  textInputMessage: {
    height: 40,
    width: 290,
    borderColor: "grey",
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
    padding: 5,
    fontSize: 18,
  },
  inputErrorName: {
    width: 300,
    color: "red"
  },
  textInputPrice: {
    height: 40,
    width: 80,
    borderColor: "grey",
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    fontSize: 18,
    fontFamily: "Avenir",
  },
  textToInput: {
    fontSize: 20,
    marginTop: 10,
    marginBottom: 10,
    fontFamily: "Avenir",
    width: "auto",
  },
  amountText: {
    fontSize: 20,
    margin: 10,
    marginLeft: 15,
    marginRight: 15,
    fontFamily: "Avenir",
  },
  onePriceContainer: {
    flexDirection: "row",
  },
  onePriceMassageview: {
    marginRight: 14,
    width: 290,
  },
  onePricePriceview: {
    flex: 1,
    marginRight: 20,
  },
  inputErrorPrice: {
    width: 190,
    color: "red"
  },
  addOneItemBtnView: {},
  itemInnerContainerRight: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemInnerContainerLeft: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 25,
    width: 400,
    fontFamily: "Avenir",
  },
  modifyItemInCartButton: {
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    fontFamily: "Avenir",

    padding: 1,
    justifyContent: "center",
  },
  addBtnStyle: {
    width: 100,
    height: 40,
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    margin: 20,
    marginTop: 23,
    position: "relative",
    top: 24,
    fontFamily: "Avenir",
  },
  addBtnStyleText: {
    color: "#457F24",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 8,
    fontFamily: "Avenir",
  },
  newCustumerBtnView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
  },
  newCustumerBtnViewBtn: {
    width: "auto",
    height: 35,
    borderColor: "darkgrey",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderRadius: 10,
    display: "flex",
    position: "relative",
    top: 20,
  },
  newCustumerBtnViewText: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
    paddingTop: 5,
    paddingLeft: 10,
    paddingRight: 10,
    textAlign: "center",
    fontFamily: "Avenir",
  },

});

export const styles = StyleSheet.create(mergedStyles);