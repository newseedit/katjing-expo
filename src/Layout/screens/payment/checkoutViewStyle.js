import { Dimensions, StyleSheet, useWindowDimensions, Platform } from 'react-native';


export const styles = ({checkDimension}) => StyleSheet.create({

    CheckoutContainer: {
      flex: 4,
      padding: 10,
      minWidth: "54%",
      maxHeight: "85%",
      paddingBottom: 20,
      backgroundColor: "#FFFFFF",
    },
    itemContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      display: "flex",
      borderBottomWidth: 1,
      borderColor: "#DCDCDC",
      padding:checkDimension? 4 : 2,
      
    },
    itemInnerContainer: {
      flexDirection: "row",
    },
    header: {
      fontSize:checkDimension? 25 : 20,
      color: "#457F24",
      marginTop: checkDimension? 10 : 0,
      fontFamily: "Avenir",
    },
    itemScrollView: {
      display: "flex",
      borderTopWidth: 2,
      borderBottomWidth: 2,
      borderColor: "Black",
      minHeight: checkDimension? "67%" : "55%", 
      maxHeight: checkDimension? "69%" : "55%",
    },
    headerTotalSum: {
      fontSize: checkDimension? 40 : 30,
      width: "auto",
      color: "#457F24",
      marginTop: checkDimension? 10 : 0,
      textAlign: "right",
      fontFamily: "Avenir",
    },
    itemText: {
      fontSize: checkDimension? 20 : 15,
      padding: 10,
      paddingLeft: 0,
      fontFamily: "Avenir",
    },
    textInputMessage: {
      height: checkDimension? 40 : 30,
      width: checkDimension? 290 : 280,
      borderColor: "grey",
      borderRadius: 10,
      borderWidth: 1,
      marginBottom: 10,
      padding: 5,
      fontSize: checkDimension? 18 : 13,
    },
    inputErrorName: {
      width: 300, 
      color: "red" 
    },
    textInputPrice: {
      height: checkDimension? 40 : 30,
      width: checkDimension? 80 : 60,
      borderColor: "grey",
      borderRadius: 10,
      borderWidth: 1,
      padding: checkDimension? 10 : 5,
      fontSize: checkDimension? 18 : 13,
      fontFamily: "Avenir",
    },
    textToInput: {
      fontSize: checkDimension? 20 : 15,
      marginTop: 10,
      marginBottom: 10,
      fontFamily: "Avenir",
      width:"auto",
    },
    amountText: {
      fontSize: checkDimension? 20 : 15,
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
      width: Platform.OS === "Android" ? 270 : 290,
    },
    onePricePriceview: {
      flex: 1,
      marginRight: 10,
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
      paddingRight:25,
      width: 400,
      fontFamily: "Avenir",
    },
    modifyItemInCartButton: {
      borderColor: "darkgrey",
      borderWidth: 1,
      borderRadius: 10,
      fontFamily: "Avenir",
    },
    addBtnStyle: {
      width: 100,
      height: checkDimension? 40 : 30,
      borderColor: "darkgrey",
      borderWidth: 1,
      borderRadius: 10,
      margin: 20,
      marginTop: 23,
      position: "relative",
      top: checkDimension? 24 : 17.5,
      fontFamily: "Avenir",
    },
    addBtnStyleText: {
      color: "#457F24",
      fontSize: checkDimension? 18: 13,
      fontWeight: "bold",
      textAlign: "center",
      paddingTop: checkDimension? 8 : 5,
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
      top: checkDimension? 20 : 0,
    },
    newCustumerBtnViewText: {
      color: "black",
      fontSize: checkDimension? 18 : 15,
      fontWeight: "bold",
      paddingTop: 5,
      paddingLeft: 10,
      paddingRight: 10,
      textAlign: "center",
      fontFamily: "Avenir",
    },
  });
  