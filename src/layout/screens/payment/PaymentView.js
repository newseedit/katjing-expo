import { useTranslation } from "react-i18next";
import {
  useState,
  useContext,
  useCallback,
  useEffect
} from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SwishQrCode, MobilePayDkQrCode, MobilePayFiQrCode } from "../../../services/qrCode";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ToastKatjing } from '../../../services/ToastKatjing';
import { SettingsContext } from "../../../context/SettingsContext";
import { useFocusEffect } from "@react-navigation/native";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import CustomButton from "../../../components/CustomButton";

export function PaymentView(props) {
  const showPaymentView = props.showPaymentView;
  const [ showPaymentQR, setShowPaymentQR ] = useState();
  const [ number, setNumber ] = useState("");
  const [ message, setMessage ] = useState("");
  const [ payment, setPayment ] = useState("Swish");

  const { t } = useTranslation();
  const totalSum = props.totalSum;
  const amount = totalSum;
  const potentialTip = amount % 10 === 0 ? 0 : 10 - (amount % 10);
  // Default to Swish for backwards compatibility
  const {
    recipientName,
    recipientNumber,
    recipientMessage,
    paymentMethod,
    roundUp,
  } = useContext(SettingsContext);

  const { themeSettings } = useContext(ThemeContext);
  const styles = ThemeService.getStyle(checkoutViewStyle, themeSettings);

  const paymentStyleRotate = (props) =>
    StyleSheet.create({ transform: [{ rotate: props.rotate }] });
  const [rotateSwish, setRotateSwish] = useState("0deg");

  useEffect(() => {
    setNumber(recipientNumber);
    setMessage(recipientMessage);
    setPayment(paymentMethod);
    updateShowPaymentQR();
  }, [recipientNumber, recipientMessage, paymentMethod, totalSum]);

  useFocusEffect(
    useCallback(() => {
      setNumber(recipientNumber);
      setMessage(recipientMessage);
      setPayment(paymentMethod);
      updateShowPaymentQR();
    }, [recipientNumber, recipientMessage, paymentMethod, totalSum])
  );

  function updateShowPaymentQR() {
    if (number && payment && totalSum > 0) {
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
        <View style={paymentStyleRotate({ rotate: rotateSwish })}>
          <View style={styles.rotateView}>
            {
              showPaymentQR ?
                <>
                  <View style={styles.qrImage}>
                    {payment === "Swish" ? <SwishQrCode number={number} amount={amount} message={message} /> : null}
                    {payment === "MoPDK" ? <MobilePayDkQrCode number={number} amount={amount} message={message} /> : null}
                    {payment === "MoPFI" ? <MobilePayFiQrCode number={number} amount={amount} message={message} /> : null}
                  </View>
                  <Text style={styles.recipientNumber}>
                    {recipientNumber}
                  </Text>
                  <Text style={styles.recipientName}>
                    {recipientName}
                  </Text>
                </>
                :
                null
            }
            <Text style={styles.totalSumText}>{t("paymentDueSum")}</Text>
            <Text style={styles.totalSumValue}>
              {totalSum} {t("checkoutTotalSumValue")}
            </Text>
            {
              (roundUp && (potentialTip > 0)) ?
                <View>
                  <View style={styles.roundUpContainer}>
                    <CustomButton
                      label={t("roundUpPlease", { amount: potentialTip })}
                      styleContainer={styles.button}
                      styleLabel={styles.buttonText}
                      onPress={() => {
                        props.addTip(potentialTip);
                        ToastKatjing(t("roundUpThankYou"));
                      }}
                    />
                  </View>
                </View>
                :
                null
            }
            {
              recipientMessage ?
                <View>
                  <Text style={styles.messageHeader}>
                    {t("paymentMessageInformation")}
                  </Text>
                  <Text style={styles.messageText}> {recipientMessage} </Text>
                </View>
                :
                null
            }
            {
              recipientNumber ?
                <View>
                  {
                    recipientNumber && payment === "Swish" ?
                      <Text style={styles.paymentInfoText}>
                        {t("paymentInfoTextAboutSwish")}
                      </Text>
                      :
                      null
                  }
                  {
                    recipientNumber && (payment === "MoPDK" || payment === "MoPFI") ?
                      <Text style={styles.paymentInfoText}>
                        {t("paymentInfoTextAboutMobilepay")}
                      </Text>
                      :
                      null
                  }
                </View>
                :
                <Text style={styles.paymentInfoText}>
                  {t("paymentInfoTextMissing")}
                </Text>
            }
          </View>
        </View>
      </View>
  );
}

// TODO: move to separate file and "inherit" from common styles
const checkoutViewStyle = (context) => ({
  paymentContainer: {
    flex: 1,
    padding: context.mediumSpacing,
  },
  rotateBtnIconView: {
    display: "flex",
    position: "absolute",
    right: -10,
    padding: context.mediumSpacing,
    alignSelf: "flex-end",
    zIndex: 11, // eleven is even more powerful than 99999999. It goes to eleven!
  },
  rotateBtnIcon: {
    fontSize: context.fontSize * 2,
  },
  rotateView: {
    alignItems: "center"
  },
  qrImage: {
    margin: context.mediumSpacing,
    marginBotom: 0,
    padding: 0,
    width: 220,
    height: 220,
    justifyContent: "center",
  },
  recipientNumber: {
    fontSize: context.fontSize * 1.5,
    paddingTop: context.smallSpacing,
    fontFamily: context.fontFamily,
  },
  roundUpContainer: {
    textAlign: "center",
  },
  recipientName: {
    textAlign: "center",
    fontFamily: context.fontFamily,
    fontSize: context.fontSize,
  },
  totalSumText: {
    fontSize: context.fontSize * 1.5,
    marginTop: context.mediumSpacing,
    fontFamily: context.fontFamily,
  },
  totalSumValue: {
    fontSize: context.fontSize * 2.5,
    textAlign: "center",
    fontFamily: context.fontFamily,
  },
  messageHeader: {
    fontSize: context.fontSize,
    fontFamily: context.fontFamily,
    textAlign: "center",
    marginTop: context.mediumSpacing,
  },
  messageText: {
    fontSize: context.fontSize * 1.5,
    textAlign: "center",
    fontFamily: context.fontFamily,
  },
  paymentInfoText: {
    fontSize: context.fontFineprintSize,
    padding: context.smallSpacing,
    fontFamily: context.fontFamily,
    textAlign: "center",
  },
});
