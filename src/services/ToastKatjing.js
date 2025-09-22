import { Platform, ToastAndroid } from 'react-native';
import Toast from 'react-native-root-toast';

export function ToastKatjing (message) {

    console.log("ToastKatjing: ", message);
    if (Platform.OS === 'ios') {
        let toast = Toast.show(message, {
            duration: Toast.durations.SHORT,
            position: Toast.positions.CENTER,
            shadow: true,
            animation: true,
            hideOnPress: true,
            delay: 0,
        });
    }
    else if (Platform.OS === 'android') {
        let toast = ToastAndroid.showWithGravity( message, ToastAndroid.SHORT, ToastAndroid.CENTER);
    }
    else{
        alert(message); // Fallback for unsupported platforms
    }
    else{
        alert(message); // Fallback for unsupported platforms
    }

    return;
}
