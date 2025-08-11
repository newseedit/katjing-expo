import QRCode from 'react-native-qrcode-svg';
import { internationalPhoneNumberFormat } from "./HelperService";

// Generate QR code for Swish
export const SwishQrCode = (props) => {
    const {number, amount, message} = props
    const swishLogo = require('../../assets/SwishLogo.png');
    const formatedNumber = internationalPhoneNumberFormat(number, "46");

    if (amount != 0) {
        const url = `https://app.swish.nu/1/p/sw/?sw=${formatedNumber}&amt=${amount}.0&msg=`+encodeURIComponent(message);
        return (
            <QRCode
                value={url}
                logo={swishLogo}
                logoSize={50}
                logoBackgroundColor='white'
                logoBorderRadius={50}
                size={220}
                logoMargin={5}
            />
        )
    } else {
        const url = `https://app.swish.nu/1/p/sw/?sw=${formatedNumber}&msg=`+encodeURIComponent(message);
        return (
            <QRCode
                value={url}
                logo={swishLogo}
                logoSize={30}
                logoBackgroundColor='white'
                logoBorderRadius={50}
                size={220}
                logoMargin={5}
            />
        )
    }
}

// Generate QR code for MobilePay Denmark
export const MobilePayDkQrCode = (props) => {
    const {number, amount, message} = props
    const formatedNumber = internationalPhoneNumberFormat(number, "45");
    const url = `https://mobilepay.dk/erhverv/betalingslink/betalingslink-svar?phone=${formatedNumber}&amount=${amount}&comment=`+encodeURIComponent(message);
    return(
        <QRCode
            value={url}
            size={220}
        />
    )
}

// Generate QR code for MobilePay Finland
export const MobilePayFiQrCode = (props) => {
    const {number, amount, message} = props
    const formatedNumber = internationalPhoneNumberFormat(number, "358");
    const url = `https://www.mobilepay.fi/Yrityksille/Maksulinkki/maksulinkki-vastaus?phone=${formatedNumber}&amount=${amount}&comment=`+encodeURIComponent(message);
    return(
        <QRCode
            value={url}
            size={220}
        />
    )
}
