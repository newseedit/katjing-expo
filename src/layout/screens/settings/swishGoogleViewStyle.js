import { StyleSheet, PixelRatio } from 'react-native';

const scaleFont = (size) => size * PixelRatio.getFontScale();

export const styles = ({checkDimension}) => StyleSheet.create({
    settingsContainer: {
      flex: 4,
      marginLeft: 20,
      marginRight: 25,
    },
    swishHeaderContainer: {
      marginTop: 10,
    },
    header: {
      fontSize: checkDimension? scaleFont(20) : scaleFont(20),
      color: "#457F24",
      fontFamily: "Avenir"
      
  
    },
    swishInnerContainer: {
      padding: 0, 
      paddingTop: 0, 
    },
    recipientNumberNameView: {
      justifyContent: "space-between",
      display: "flex",
      flexDirection: "row",
    },
    text: {
      fontSize: checkDimension? scaleFont(18) : scaleFont(16),
      marginTop: 5,
      marginBottom: 0,
      fontFamily: "Avenir"
    },
    textInput: {
      height: 40,
      width: 215,
      borderColor: "grey",
      borderRadius: 10,
      borderWidth: 1,
      marginBottom: 5,
      padding: 5,
      marginTop: 8,
      fontSize: checkDimension? scaleFont(18) : scaleFont(16),
      fontFamily: "Avenir"
    },
    textInputMessage: {
      height: 40,
      borderColor: "grey",
      borderRadius: 10,
      borderWidth: 1,
      marginBottom: 5,
      padding: 5,
      marginTop: 8,
      fontSize: checkDimension? scaleFont(18) : scaleFont(16),
      fontFamily: "Avenir"
    },
    button: {
      color: "#457F24",
    },
    swishBtnView: {
      paddingTop: 20,
      paddingBottom: 40,
      display: "flex",
      flexDirection: "row",
    },
    addSwishBtn: {
      borderWidth: 1,
      borderColor: "#457F24",
      borderRadius: 10,
      flex: 1,
      marginRight: 5,
      marginLeft: 5, 
    },
    addSwishBtnText: {
      color: "#457F24",
      fontSize: checkDimension? 18 : 15,
      fontWeight: "bold",
      padding: checkDimension? 10 : 5,
      textAlign: "center",
      fontFamily: "Avenir"
    },
    selectSwishBtn: {
      borderWidth: 1,
      borderColor: "#457F24",
      backgroundColor: "#457F24",
      borderRadius: 10,
      flex: 1,
      marginRight: 5,
      marginLeft: 5, 
    },
    selectSwishBtnText: {
      color: "white",
      fontSize: checkDimension? 18 : 15,
      fontWeight: "bold",
      padding: checkDimension? 10 : 5,
      textAlign: "center",
      fontFamily: "Avenir"
    },
    googleHeaderView: {
      marginTop: checkDimension? 25 : 22,
      display: "flex",
      flexDirection: "row",
      borderTopColor: "#ccc",
      borderTopWidth: 1,
      paddingTop: 10,
    },
    googleHeaderTextView: {
      marginTop: 5,  
      display: "flex", 
      flexDirection: "row" 
    },
    spaceBetweengoogleBtns: {
      paddingBottom:20,
    },
    openGoogleBtn: {
      borderWidth: 1,
      borderColor: "#457F24",
      borderRadius: 10,
      alignSelf: "flex-end",
    },
    openGoogleBtnText: {
      color: "#457F24",
      fontSize: checkDimension? 18 : 15,
      fontWeight: "bold",
      padding: 10,
      textAlign: "center",
      fontFamily: "Avenir" 
    },
    resetGoogleBtn: {
      borderWidth: 1,
      borderColor: "darkgrey",
      borderRadius: 10,
      alignSelf: "flex-end",
    },
    resetGoogleBtnText: {
      color: "#457F24",
      fontSize: checkDimension? 18 : 15,
      fontWeight: "bold",
      padding: 10,
      textAlign: "center",
      fontFamily: "Avenir"
    },
    questionIcon: {
      padding: 6,
      borderColor: 'darkgrey',
      borderWidth: 1,
      borderRadius: 15,
      margin: 0,
      marginLeft: 10,
    },
    googleSyncedText: {
      paddingTop: 5, 
      fontFamily: "Avenir"
    },
    childlookView: { 
      borderTopColor: "#ccc", 
      borderTopWidth: 1, 
      marginTop: 25, 
      paddingTop: 15 
    },
    childlookTextView: {
      marginTop: 5, 
      display: "flex", 
      flexDirection: "row" 
    },
    childBtnview: {   
      display: "flex",
      justifyContent: "space-between",
      paddingTop: 0,
      fontFamily: "Avenir",
      paddingBottom: 20,
    },
    textGoggleLock: {
      fontSize: 18,
      paddingTop: 5,
      marginBottom: 0,
      paddingLeft: 15,
      paddingBottom: 20,
    },
    lockBtnRight: {
      alignSelf:'flex-end',
      justifyContent:'flex-end',
      borderColor: "darkgrey",
      borderWidth: 1,
      borderRadius: 10, 
      marginBottom: 20,
    },
    lockBtn: {
      borderColor: "darkgrey",
      borderWidth: 1,
      borderRadius: 10,    
      height: 44,
      width: "auto",
    },
    lockBtnText: {
      justifyContent: 'center',
      color: "#457F24",
      fontSize: checkDimension? 18 : 15,
      fontWeight: "bold",
      textAlign: "center",
      fontFamily: "Avenir",
      padding: 8,
    },
    iconflags: {
      width: 45,
      height: 30,
      marginRight: 10,
      marginTop: checkDimension? 0 : 0,
      marginBottom: 10,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius:10,
      borderColor: 'darkgrey',
      borderWidth: 1,
      borderRadius: 5,
    },
    container: {
      padding: 20,
      paddingBottom: 0,
      paddingLeft: 0,
      paddingTop: 5,
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 15,
    },
    header: {
      fontSize: checkDimension? scaleFont(20) : scaleFont(20),
      marginBottom: 10,
    },
    swishViewContainer: {
    paddingTop: 20,
    paddingBottom: 20,
  },
errorInput: {
  borderColor: 'red',
  borderWidth: 1,
  borderStyle: 'dotted',
},
  errorBorder: {
  borderWidth: 2,
  borderColor: 'red',
  borderStyle: 'dotted',
  borderRadius: 8,
},
errorText: {
  color: 'red',
  fontSize: 12,
},
  });