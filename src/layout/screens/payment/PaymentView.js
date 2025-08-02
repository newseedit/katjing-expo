import { useTranslation } from "react-i18next";
import { useState, useContext, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions
} from "react-native";
import { SwishQrCode, MobilePayDkQrCode, MobilePayFiQrCode } from "../../../services/qrCode";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ToastKatjing } from '../../../services/ToastKatjing';
import { SettingsContext } from "../../../context/SettingsContext";
import { useFocusEffect } from "@react-navigation/native";

export function PaymentView(props) {
  const showPaymentView = props.showPaymentView;
  const [ showPaymentQR, setShowPaymentQR ] = useState();

  const { t } = useTranslation();
  const totalSum = props.totalSum;
  const swishSetting = props.swishSetting;
  // a Swish number must be in international format, fix it if its not
  const number = swishSetting.recipientNumber?.startsWith("0") ? "46" + swishSetting.recipientNumber.substring(1) : swishSetting.recipientNumber;
  const amount = totalSum;
  const potentialTip = amount % 10 === 0 ? 0 : 10 - (amount % 10);
  const message = swishSetting.message;
  const showSwishName = swishSetting.recipientName;
  // Default to Swish for backwards compatibility
  const Payment = swishSetting.selectedOption || "Swish";
  const {
    recipientName,
    recipientNumber,
    recipientMessage,
    paymentMethod,
    roundUpActive,
    itemList,
  } = useContext(SettingsContext);

  const styleSheet = (props) =>
    StyleSheet.create({ transform: [{ rotate: props.rotate }] });
  const [rotateSwish, setRotateSwish] = useState("0deg");

  useFocusEffect(
    useCallback(() => {
      updateShowPaymentQR();
    }, [recipientNumber, paymentMethod, totalSum])
  );

  function updateShowPaymentQR() {
    if (recipientNumber && paymentMethod && totalSum > 0) {
      setShowPaymentQR(true);
    } else {
      setShowPaymentQR(false);
    }
  }


  function rotateSwishView() {
    if (rotateSwish === "0deg") {
      setRotateSwish("180deg");
    } else if (rotateSwish === "180deg") {
      setRotateSwish("0deg");
    }
  }
  return (
      !showPaymentView ?
      <View style={styles.paymentContainer}>
      </View>
      :
      <View style={styles.paymentContainer}>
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
              showPaymentQR ?
                <View>
                  <View style={styles.qrImage}>
                    {Payment === "Swish" ? <SwishQrCode number={number} amount={amount} message={message} /> : null}
                    {Payment === "MoPDK" ? <MobilePayDkQrCode number={number} amount={amount} message={message} /> : null}
                    {Payment === "MoPFI" ? <MobilePayFiQrCode number={number} amount={amount} message={message} /> : null}
                  </View>
                  <Text style={styles.recipientNumber}>
                    {swishSetting.recipientNumber}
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
              (roundUpActive && (potentialTip > 0)) ?
                <View>
                  <Text style={styles.RoundUp}>
                    <TouchableOpacity
                      style={styles.roundUpButton}
                      onPress={() => {
                        props.addTip(potentialTip);
                        ToastKatjing(t("roundUpThankYou"));
                      }}
                    >
                      <Text style={styles.roundUpButtonText}>
                        {t("roundUpPlease", { amount: potentialTip })}
                      </Text>
                    </TouchableOpacity>

                  </Text>
                </View>
                :
                null
            }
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
              swishSetting.recipientNumber ?
                <View>
                  {
                    swishSetting.recipientNumber && Payment === "Swish" ?
                      <Text style={styles.InfoSwishText}>
                        {t("swishInfoTextAboutSwish")}
                      </Text>
                      :
                      null
                  }
                  {
                    swishSetting.recipientNumber && Payment === "MoPDK" || Payment === "MoPFI" ?
                      <Text style={styles.InfoSwishText}>
                        {t("swishInfoTextAboutMobilepay")}
                      </Text>
                      :
                      null
                  }
                </View>
                :
                <Text style={styles.InfoSwishText}>
                  {t("swishInfoTextMissingPaymentInfo")}
                </Text>
            }
          </View>
        </View>
      </View>
  );
}


const styles = StyleSheet.create({
  paymentContainer: {
    flex: 1,
    padding: 30,
  },
  rotateBtnIconView: {
    display: "flex",
    position: "absolute",
    right: -10,
    padding: 20,
    alignSelf: "flex-end",
    borderSize: 1,
    borderColor: "grey",
  },
  rotateBtnIcon: {
    fontSize: 40,
  },
  rotateView: {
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
  qrImage: {
    margin: 20,
    marginTop: 0,
    width: 220,
    height: 220,
    justifyContent: "center",
  },
  recipientNumber: {
    fontSize: 40,
    paddingTop: 10,
    fontFamily: "Avenir",
  },
  RoundUp: {
    fontSize: 40,
    textAlign: "center",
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
    paddingLeft: 12,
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
  },
  roundUpButton: {
    width: '200',
    height: 50,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    marginRight: 100,
    marginLeft: 100,

  },
  roundUpButtonText: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
