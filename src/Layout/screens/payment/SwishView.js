import { useTranslation } from "react-i18next";
import { useState, rotation } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SwishQrCode } from "../../../services/qrCode";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();

export function SwishView(props) {
  const { t } = useTranslation();
  const totalSum = props.totalSum;
  const cart = props.cart;
  const swishSetting = props.swishSetting;
  // a Swish number must be in international format, fix it if its not
  const number = swishSetting.swishNumber?.startsWith("0") ? "46" + swishSetting.swishNumber.substring(1) : swishSetting.swishNumber;
  const amount = totalSum;
  const message = swishSetting.message;
  const showSwishName = swishSetting.swishName;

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
    <View style={styles.swishContainer}>
      <TouchableOpacity
        style={styles.rotateBtnIconView}
        onPress={() => {
          rotateSwishView();
        }}
      >
        <MaterialCommunityIcons
          style={styles.rotateBtnIcon}
          name="rotate-3d-variant"
        />
      </TouchableOpacity>
      <View style={styleSheet({ rotate: rotateSwish })}>     
        <View style={styles.rotateView}>
          {
            swishSetting.swishNumber ?
            <View style={styles.swishView}>
              <View style={styles.qrArea}>
              <View style={styles.qrImage}>
                <SwishQrCode number={number} amount={amount} message={message} />
              </View>
            </View>
            <Text style={styles.swishNumber}>
              {swishSetting.swishNumber}
            </Text>
            <Text style={styles.InfoSwishText}>{showSwishName}</Text>
            </View>
            :
            null
          }
          <Text style={styles.totalSumText}>{t("swishSumText")}</Text>
          <Text style={styles.totalSum}>
            {totalSum} {t("checkoutTotalSumValue")}
          </Text>
          {
            swishSetting.message ?
          <View>
            <Text style={styles.swishMessageText}>
              {t("swishMsgText")}
            </Text>
            <Text style={styles.SwishText}> {swishSetting.message} </Text>
          </View>
          :
          null
          }
          {
            swishSetting.swishNumber ?
            <Text style={styles.InfoSwishText}>
              {t("swishInfoTextAboutSwish")}
            </Text>
            :
            null
          }
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    height: 210,
    borderRadius: 20,
  },
  qrImage: {
    margin: 20,
    marginTop: -2,
    width: 220,
    height: 220,
    justifyContent: "center",
  },
  swishNumber: {
    fontSize: 40, 
    paddingTop: 10, 
    fontFamily: "Avenir",
  },
  SwishText: {
    fontSize: 40,
    textAlign: "center",
    fontFamily: "Avenir",
  },
  InfoSwishText: {
    fontSize: 14,
    paddingBottom: 5,
    paddingTop: 5,
    fontFamily: "Avenir",
  },
  totalSumText: {
    fontSize: 25,
    marginTop: 15, 
    fontFamily: "Avenir", 
  },
  totalSum: {
    fontSize: 70, 
    textAlign: "center",  
    fontFamily: "Avenir",
  },
  swishMessageText: {
    fontSize: 20, 
    textAlign: "center", 
    marginTop: 15, 
    fontFamily: "Avenir", 
  }
});
