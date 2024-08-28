import QRCode from 'react-native-qrcode-svg';

const swishLogo = require('../assets/SwishLogoPrimaryPNG.png');

export const SwishQrCode = (props) => {
    const {number, amount, message} = props

    if (amount != 0) {
        const url = `https://app.swish.nu/1/p/sw/?sw=${number}&amt=${amount}.0&msg=${message}`
        console.log(url);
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
        const url = `https://app.swish.nu/1/p/sw/?sw=${number}.0&msg=${message}`
        console.log(url);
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
