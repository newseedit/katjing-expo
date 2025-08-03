import {
    StyleSheet,
    View,
    ScrollView,
    Text,
    TextInput
} from 'react-native';
import { useTranslation } from 'react-i18next';
import {
    useCallback,
    useState,
    useContext,
} from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ToastKatjing } from '../../../services/ToastKatjing';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { SettingsContext } from "../../../context/SettingsContext";

export const ChildLockView = (props) => {
    const { t } = useTranslation()
    const [passcode, setPasscode] = useState('')
    const [repeatPasscode, setRepeatPasscode] = useState('')
    const navigation = useNavigation();
    const {
        childLock,
        setChildLock,
        saveSettings
    } = useContext(SettingsContext);

    useFocusEffect(
        useCallback(() => {
            setPasscode('');
            setRepeatPasscode('');
        }, [])
    )

    const validatePasscode = () => {
        if (passcode !== repeatPasscode) {
            ToastKatjing(t("PasscodeErrorMatch"))
            return false;
        }
        if (passcode.length !== 6) {
            ToastKatjing(t("PasscodeErrorLength"))
            return false;
        }
        if (isNaN(passcode) || isNaN(repeatPasscode)) {
            ToastKatjing(t("PasscodeErrorNum"))
            return false;
        }
        return true
    }

    const activateChildLock = () => {
        if (!validatePasscode()) {
            return false
        }
        setChildLock(passcode);
        saveSettings(true);
        ToastKatjing(t("ChildLockActivated"));
        navigation.navigate('Payment');
    }

    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
            <ScrollView style={styles.childLockContainer}>
                <Text style={styles.header}>
                    {t('childLockHeader')}
                </Text>
                <Text style={styles.instruction}>
                    {t('childLockInstruction')}
                </Text>
                <View style={styles.textFieldContainer}>
                    <Text style={styles.textField}>
                        {t('childLockText1')}
                    </Text>
                    <TextInput
                        style={styles.textInput}
                        value={passcode}
                        inputMode='numeric'
                        onChangeText={(value) => {
                            setPasscode(value)
                        }}
                        maxLength={6}
                        secureTextEntry={true}
                    />
                    <Text style={styles.textField}>
                        {t('childLockText2')}
                    </Text>
                    <TextInput
                        style={styles.textInput}
                        value={repeatPasscode}
                        inputMode='numeric'
                        onChangeText={(value) => {
                            setRepeatPasscode(value)
                        }}
                        maxLength={6}
                        textContentType={'passcode'}
                        secureTextEntry={true}
                    />
                </View>
                <Text style={styles.instruction}>
                    {t('childLockNote')}
                </Text>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.lockBtn}
                        onPress={() => {
                            navigation.navigate('Settings');
                        }}
                    >
                        <Text style={{ ...styles.lockBtnText, color: '#D60000' }}>
                            {t('childLockCancelBtn')}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={{ ...styles.lockBtn, marginTop: 15 }}
                        onPress={() => {
                            activateChildLock();
                        }}
                    >
                        <Text style={styles.lockBtnText}>
                            {t('childLockConfirmBtn')}
                        </Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 18,
        marginTop: 20,
        marginBottom: 10,
        fontFamily: "Avenir"
    },
    textField: {
        fontSize: 18,
        marginTop: 20,
        marginBottom: 10,
        fontFamily: "Avenir"
    },
    textFieldContainer: {
        alignSelf: 'center',
        alignItems: 'center',
    },
    textInput: {
        height: 40,
        width: 200,
        borderColor: 'grey',
        borderRadius: 10,
        borderWidth: 1,
        marginBottom: 20,
        fontFamily: "Avenir",
        fontSize: 18,
        paddingLeft: 15,
    },
    header: {
        fontSize: 30,
        marginTop: 15,
        alignSelf: 'center',
        fontFamily: "Avenir"
    },
    childLockContainer: {
        maxHeight: 700,
        width: '60%',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '5%',
        textAlign: 'center',
        padding: 30,
        paddingTop: 30,
    },
    instruction: {
        fontSize: 18,
        marginTop: 20,
        marginBottom: 30,
        alignSelf: 'center',
        fontFamily: "Avenir"
    },
    buttonContainer: {
        width: '100%',
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
    },
    activeLockButtonContainer: {
        width: '100%',
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        height: 300,
        width: '60%',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '10%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'white',
    },
    modalButtonContainer: {
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
        width: '45%',
    },
    lockBtn: {
        width: '100%',
        height: 40,
        marginTop: 0,
        borderColor: 'darkgrey',
        borderWidth: 1,
        borderRadius: 10,
        marginLeft: 20,
    },
    lockBtnReset: {
        width: '100%',
        height: 40,
        marginTop: 0,
        borderColor: 'darkgrey',
        borderWidth: 1,
        borderRadius: 10,
        marginRight: 20,
    },
    lockBtnText: {
        color: '#457F24',
        fontSize: 18,
        fontWeight: 'bold',
        padding: 8,
        paddingLeft: 10,
        paddingRight: 10,
        textAlign: 'center',
        fontFamily: "Avenir"
    }
})