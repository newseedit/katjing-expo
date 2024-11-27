//import { useState } from 'react';
import { Platform, ToastAndroid } from 'react-native';
import Toast from 'react-native-root-toast';

export function ToastKatjing (message) {

    console.log("ToastKatjing: ", message);
    if (Platform.OS === 'ios') {
        let toast = Toast.show(message, {
            duration: Toast.durations.LONG,
            position: Toast.positions.TOP,
            shadow: true,
            animation: true,
            hideOnPress: true,
            delay: 0,
        });
    }
    else if (Platform.OS === 'android') {
        let toast = ToastAndroid.showWithGravity( message, ToastAndroid.LONG, ToastAndroid.TOP);
    }

    return;
}
