import { useTranslation } from "react-i18next";
import { useState, rotation } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SwishQrCode, MobilePayDkQrCode, MobilePayFiQrCode } from "../../../services/qrCode";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();

export function PaymentView(props) {
  const { showSwish } = props;
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  
  const { t } = useTranslation();
  const totalSum = props.totalSum;
  const cart = props.cart;
  const swishSetting = props.swishSetting;
  // a Swish number must be in international format, fix it if its not
  const number = swishSetting.swishNumber?.startsWith("0") ? "46" + swishSetting.swishNumber.substring(1) : swishSetting.swishNumber;
  const amount = totalSum;
  const message = swishSetting.message;
  const showSwishName = swishSetting.swishName;
  // Default to Swish for backwards compatibility
  const Payment = swishSetting.selectedOption || "Swish";

  const styleSheet = (props) =>
    StyleSheet.create({ transform: [{ rotate: props.rotate }] });
  const [rotateSwish, setRotateSwish] = useState("0deg");

  function rotateSwishView() {
    if (rotateSwish === "0deg") {
      setRotateSwish("180deg");
    } else if (rotateSwish === "180deg") {
      setRotateSwish("0deg");
    }
  }
  return (
    showSwish ? (
      <View style={
        styles({ checkDimension: checkDimension })
          .swishContainer
      }>
        <TouchableOpacity
          style={styles({ checkDimension: checkDimension }).rotateBtnIconView}
          onPress={() => {
          rotateSwishView();
        }}
      >
        <MaterialCommunityIcons
          style={styles({ checkDimension: checkDimension }).rotateBtnIcon}
          name="rotate-3d-variant"
        />
      </TouchableOpacity>
      <View style={styleSheet({ rotate: rotateSwish })}>     
        <View style={styles({ checkDimension: checkDimension }).rotateView}>
          {
            swishSetting.swishNumber ?
            <View style={styles({ checkDimension: checkDimension }).swishView}>
              <View style={styles({ checkDimension: checkDimension }).qrArea}>
              <View style={styles({ checkDimension: checkDimension }).qrImage}>
                {Payment === "Swish" ? <SwishQrCode number={number} amount={amount} message={message} /> : null}
                {Payment === "MoPDK" ? <MobilePayDkQrCode number={number} amount={amount} message={message} /> : null}
                {Payment === "MoPFI" ? <MobilePayFiQrCode number={number} amount={amount} message={message} /> : null}
              </View>
            </View>
            <Text style={styles({ checkDimension: checkDimension }).swishNumber}>
              {swishSetting.swishNumber}
            </Text>
            <Text style={styles({ checkDimension: checkDimension }).InfoSwishText}>{showSwishName}</Text>
            </View>
            :
            null
          }
          <Text style={styles({ checkDimension: checkDimension }).totalSumText}>{t("swishSumText")}</Text>
          <Text style={styles({ checkDimension: checkDimension }).totalSum}>
            {totalSum} {t("checkoutTotalSumValue")}
          </Text>
          {
            swishSetting.message ?
          <View>
            <Text style={styles({ checkDimension: checkDimension }).swishMessageText}>
              {t("swishMsgText")}
            </Text>
            <Text style={styles({ checkDimension: checkDimension }).SwishText}> {swishSetting.message} </Text>
          </View>
          :
          null
          }
          {
            swishSetting.swishNumber ?
              <View>
              {
                swishSetting.swishNumber && Payment === "Swish" ?
                <Text style={styles({ checkDimension: checkDimension }).InfoSwishText}>
                  {t("swishInfoTextAboutSwish")}
                </Text>
                :
                null
              }
              {
                swishSetting.swishNumber && Payment === "MoPDK" || Payment === "MoPFI" ?
                <Text style={styles({ checkDimension: checkDimension }).InfoSwishText}>
                  {t("swishInfoTextAboutMobilepay")}
                </Text>
                :
                null
              }
              </View>
              :
              <Text style={styles({ checkDimension: checkDimension }).InfoSwishText}>
                {t("swishInfoTextMissingPaymentInfo")}
              </Text>
          }
        </View>
      </View>
    </View>) : <>
    </>
  );
}


const styles = ({checkDimension}) => StyleSheet.create({
  swishContainer: {
    flex: 4,
    height: "100%",
    padding: 30,
    paddingTop: 0,
    marginBottom: 15,
    margin: 5,
    borderLeftWidth: 2,
    borderColor: "#FAFAFA",
  },
  rotateBtnIconView: {
    display: "flex",
    position: "absolute",
    right: -15,
    padding: 15,
    alignSelf: "flex-end",
    borderSize: 1,
    borderColor: "grey",
  },
  rotateBtnIcon: {
    fontSize: 40,
  },
  rotateView:{
    alignItems: "center"
  },
  header: {
    fontSize: 20,
    color: "green",
    marginTop: 15,
    fontFamily: "Avenir",
  },
  text: {
    fontSize: 18,
    marginTop: 5,
    fontFamily: "Avenir",
  },
  Text: {
    fontSize: 16,
    marginTop: 5,
    marginRight: 15,
    fontFamily: "Avenir",
  },
  swishView: {
    alignItems: "center", 
  },
  qrArea: {
    marginTop: Dimensions.get("screen").height<750? 0 : 5,
    width: 210,
    height: checkDimension? 210 : 190,
    borderRadius: 20,
  },
  qrImage: {
    margin: 20,
    marginTop: checkDimension? -2 : -20,
    width: 220,
    height: 220,
    justifyContent: "center",
  },
  swishNumber: {
    fontSize: checkDimension? 40 : 25, 
    paddingTop: checkDimension? 10 : 0, 
    fontFamily: "Avenir",
  },
  SwishText: {
    fontSize: checkDimension? 40 : 25,
    textAlign: "center",
    fontFamily: "Avenir",
  },
  InfoSwishText: {
    fontSize: 14,
    paddingBottom: checkDimension? 5 : 0,
    paddingTop: checkDimension? 5 : 0,
    paddingLeft: checkDimension? 12 : 0,
    fontFamily: "Avenir",
  },
  totalSumText: {
    fontSize: checkDimension? 25 : 15,
    marginTop: checkDimension? 15 : 0, 
    fontFamily: "Avenir", 
  },
  totalSum: {
    fontSize: checkDimension? 70 : 25, 
    textAlign: "center",  
    fontFamily: "Avenir",
  },
  swishMessageText: {
    fontSize: checkDimension? 20 : 15, 
    textAlign: "center", 
    marginTop: 15, 
    fontFamily: "Avenir", 
  }
});
