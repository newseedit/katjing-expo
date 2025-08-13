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
import { SettingsContext } from "../../../context/SettingsContext";
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";
import CustomButton from "../../../components/CustomButton";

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

    const { themeSettings } = useContext(ThemeContext);
    const styles = ThemeService.getStyle(childLockViewStyle, themeSettings);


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
        <View style={styles.container}>
            <ScrollView 
                style={styles.childLockContainer}
                keyboardShouldPersistTaps='handled'
                contentContainerStyle={{ paddingBottom: 64 }} // Add extra space at the end
            >
                <Text style={styles.header}>
                    {t('childLockHeader')}
                </Text>
                <Text style={styles.paragraph}>
                    {t('childLockInstruction')}
                </Text>
                <View style={styles.textFieldContainer}>
                    <Text style={styles.text}>
                        {t('childLockText1')}
                    </Text>
                    <TextInput
                        style={styles.inputText}
                        value={passcode}
                        inputMode='numeric'
                        onChangeText={(value) => {
                            setPasscode(value)
                        }}
                        maxLength={6}
                        secureTextEntry={true}
                    />
                    <View style={styles.childLockInputSpacing} />
                    <Text style={styles.text}>
                        {t('childLockText2')}
                    </Text>
                    <TextInput
                        style={styles.inputText}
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
                <Text style={styles.paragraph}>
                    {t('childLockNote')}
                </Text>
                <View style={styles.buttonContainer}>
                    <CustomButton
                        icon={'close'}
                        label={t('childLockCancelBtn')}
                        styleContainer={[styles.button, styles.buttonDanger]}
                        styleLabel={[styles.buttonText, styles.buttonTextDanger]}
                        onPress={() => {
                            navigation.navigate('Settings');
                        }}
                    />
                    <CustomButton
                        icon={'lock'}
                        label={t('childLockConfirmBtn')}
                        styleContainer={styles.button}
                        styleLabel={styles.buttonText}
                        onPress={() => {
                            activateChildLock();
                        }}
                    />
                </View>
            </ScrollView>
        </View>
    )
}

const childLockViewStyle = (context) => StyleSheet.create({
    textFieldContainer: {
        flex: 1,
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: context.mediumSpacing,
        marginBottom: context.mediumSpacing,
    },
    childLockInputSpacing: {
        marginTop: context.mediumSpacing,
    },
    childLockContainer: {
        maxWidth: 500,
        marginLeft: 'auto',
        marginRight: 'auto',
        textAlign: 'center',
        padding: context.mediumSpacing,
    },
    buttonContainer: {
        flex: 1,
        marginTop: context.mediumSpacing,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})