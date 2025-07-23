import QRCode from 'react-native-qrcode-svg';

const swishLogo = require('../../assets/SwishLogo.png');
console.log(swishLogo);

// Generate QR code for Swish
export const SwishQrCode = (props) => {
    const {number, amount, message} = props

    if (amount != 0) {
        const url = `https://app.swish.nu/1/p/sw/?sw=${number}&amt=${amount}.0&msg=`+encodeURIComponent(message);
        return (
            <QRCode
                value={url}
                logo={swishLogo}
                logoSize={30}
                logoBackgroundColor='white'
                logoBorderRadius={50}
                size={170}
                logoMargin={5}
            />
        )
    } else {
        const url = `https://app.swish.nu/1/p/sw/?sw=${number}&msg=`+encodeURIComponent(message);
        return (
            <QRCode
                value={url}
                logo={swishLogo}
                logoSize={30}
                logoBackgroundColor='white'
                logoBorderRadius={50}
                size={170}
                logoMargin={5}
            />
        )
    }
}

// Generate QR code for MobilePay Denmark
export const MobilePayDkQrCode = (props) => {
    const {number, amount, message} = props
    const url = `https://mobilepay.dk/erhverv/betalingslink/betalingslink-svar?phone=${number}&amount=${amount}&comment=`+encodeURIComponent(message);
    
    return(
        <QRCode
            value={url}
            size={170}
        />
    )
}

// Generate QR code for MobilePay Finland
export const MobilePayFiQrCode = (props) => {
    const {number, amount, message} = props
    const url = `https://www.mobilepay.fi/Yrityksille/Maksulinkki/maksulinkki-vastaus?phone=${number}&amount=${amount}&comment=`+encodeURIComponent(message);
    
    return(
        <QRCode
            value={url}
            size={170}
        />
    )
}
