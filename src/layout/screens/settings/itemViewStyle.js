

import { StyleSheet, PixelRatio } from 'react-native';

const scaleFont = (size) => size * PixelRatio.getFontScale();


export const styles = ({ checkDimension }) => StyleSheet.create({
  addItemsContainer: {
    flex: 4,
    padding: 5,
    paddingTop: 3,
    borderRightWidth: 2,
    borderColor: "#FAFAFA",
  },
  addItemContainerInner: {
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    marginTop: 10,
  },
  header: {
    fontSize: checkDimension ? scaleFont(20) : scaleFont(20),
    color: "#457F24",
    textShadowColor: "white",
    textShadowRadius: 2,
    fontFamily: "Avenir"
  },
  text: {
    fontSize: checkDimension ? scaleFont(18) : scaleFont(15),
    marginTop: 5,
    marginBottom: 10,
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  textInputAddItemName: {
    height: 40,
    width: checkDimension ? 260 : 240,
    borderColor: "gray",
    borderWidth: 1,
    padding: 5,
    borderRadius: 10,
    fontSize: checkDimension ? scaleFont(18) : scaleFont(16),
    fontFamily: "Avenir",
    marginRight: 10,
    allowFontScaling: false,
  },
  textInputAddItemPrice: {
    height: 40,
    width: 70,
    borderColor: "gray",
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    fontSize: checkDimension ? scaleFont(18) : scaleFont(16),
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  deliteAllItemBtnView: {
    paddingTop: 20,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 5,
    marginTop: 10,
    display: "flex",
    borderBottomWidth: 3,
    borderColor: "#FAFAFA",
  },
  itemInnerContainer: {
    flexDirection: "row",
  },
  itemInnerContainerRight: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderLeftWidth: 2,
    marginRight: checkDimension ? 0 : -20,
    borderLeftColor: "#FAFAFA",
  },
  itemInnerContainerLeft: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: checkDimension ? 230 : 200,
  },
  itemText: {
    paddingTop: 8,
    paddingBottom: 8,
    fontSize: checkDimension ? scaleFont(18) : scaleFont(16),
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  itemNameText: {
    paddingTop: 8,
    paddingBottom: 8,
    fontSize: checkDimension ? scaleFont(18) : scaleFont(16),
    fontFamily: "Avenir",
    width: 230,
    marginRight: 20,
    allowFontScaling: false,
  },
  saveAreaContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  innerItemContainer: {
    flexDirection: 'row',
    width: '90%',
  },
  innerItemContainerLeft: {
    width: '65%',

  },
  googlesheetBtnStyle: {
    width: "auto",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
    alignSelf: "flex-end",
    marginTop: 15,
    marginBottom: 20,
  },
  googlesheetBtnStyleText: {
    justifyContent: 'center',
    color: "#457F24",
    fontSize: checkDimension ? scaleFont(18) : scaleFont(15),
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  deliteBtnStyle: {
    display: "flex",
    width: 150,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    textAlign: "center",
    paddingLeft: 12,
  },
  deliteBtnStyleText: {
    color: "#D60000",
    fontSize: 15,
    width: 130,
    fontFamily: "Avenir",
    marginTop: checkDimension ? 0 : -5,
    allowFontScaling: false,

  },
  InputErrorName: {
    width: 300,
    color: "red"
  },
  InputErrorPrice: {
    width: 100,
    color: "red"
  },
  loggInBtn: {
    borderWidth: 1,
    borderColor: "#457F24",
    borderRadius: 10,
    flex: 1,
    marginTop: 10,
    width : 150,
    marginLeft: '30%',
  },
  loggInBtnText: {
    color: "#457F24",
    fontSize: checkDimension? scaleFont(18) : scaleFont(15),
    fontWeight: "bold",
    padding: checkDimension? 10 : 5,
    textAlign: "center",
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  addBtnStyle: {
    width: "auto",
    height: 40,
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
   position: "relative",
  top: checkDimension ? 45 : 35,
  },
  addBtnStyleText: {
    color: "#457F24",
    fontSize: 15,
    fontWeight: "bold",
    paddingLeft: 8,
    paddingRight: 10,
    paddingTop: 8,
    fontFamily: "Avenir",
    allowFontScaling: false,

  },
  itemListView: {
    padding: 0,
    marginTop: 0,
  },

  placechangeBtn: {
    width: 34,
    height: 34,
    marginLeft: 10,
    borderRadius: 10,
    borderColor: "grey",
    borderWidth: 1
  },
  placechangeBtnText: {
    width: 34,
    padding: 6,
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  placechangeBtnInactive: {
    width: 34,
    height: 34,
    marginLeft: 10,
    borderRadius: 10,
    borderColor: "#BBB",
    borderWidth: 1
  },
  placechangeBtnTextInactive: {
    width: 34,
    padding: 6,
    fontFamily: "Avenir",
    color: "#BBB",
    allowFontScaling: false,
  },
  deliteOneItemBtn: {
    width: 34,
    height: 34,
    marginLeft: 30,
    borderRadius: 10,
    borderColor: "grey",
    borderWidth: 1,
  },
  modalContainer: {
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    height: 300,
    width: '60%',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: '10%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
  },
  instruction: {
    fontSize: checkDimension ? scaleFont(18) : scaleFont(15),
    marginTop: 20,
    marginBottom: 30,
    fontFamily: "Avenir"
  },
  modalButtonContainer: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lockBtn: {
    borderColor: 'grey',
    borderWidth: 1,
    borderRadius: 10,
  },
  lockBtnText: {
    color: '#457F24',
    fontSize: checkDimension ? scaleFont(18) : scaleFont(15),
    fontWeight: 'bold',
    padding: 8,
    paddingLeft: 10,
    paddingRight: 10,
    textAlign: 'center',
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  googleButtonContainer: {
    flexDirection: "row",
    paddingTop: 10,
    paddingBottom: 10,
  },
  googleButton: {
    borderWidth: 1,
    borderColor: "#457F24",
    borderRadius: 10,
    flex: 1,
    marginTop: 1,
  },
  googleButtonText: {
    color: "#457F24",
    fontSize: checkDimension ? scaleFont(17) : scaleFont(15),
    fontWeight: "bold",
    padding: checkDimension? 10 : 5,
    textAlign: "center",
    fontFamily: "Avenir",
    allowFontScaling: false,
  },
  googleButtonSpace: {
    width: 20
  },
  rowContainer: {
  flexDirection: 'row',
  alignItems: 'center', // vertical alignment
  marginTop: 30,
},

});

