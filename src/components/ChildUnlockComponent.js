import {
    StyleSheet,
    View,
    ScrollView,
    Modal,
    Text,
    TextInput,
    SafeAreaView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import {
    useCallback,
    useEffect,
    useState,
    useContext
} from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ToastKatjing } from '../services/ToastKatjing';
import { SettingsContext } from "../context/SettingsContext";
import { AntDesign } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ThemeService from "../services/ThemeService";
import { ThemeContext } from "../context/ThemeContext";
import CustomButton from "./CustomButton";

export const ChildUnlockComponent = ({ children }) => {
    const { t } = useTranslation()
    const [passcode, setPasscode] = useState('')
    const [unlockAttempts, setUnlockAttempts] = useState(5);
    const [showModal, setShowModal] = useState(false);
    const [childLockActive, setChildLockActive] = useState(false);
    const [childLockUnlocked, setChildLockUnlocked] = useState(false);
    const {
        childLock,
        clearSettings,
    } = useContext(SettingsContext);
    const navigation = useNavigation();

    const { themeSettings } = useContext(ThemeContext);
    const styles = ThemeService.getStyle(childUnlockStyles, themeSettings);

    const PASSCODE_ATTEMPTS = 5;

    useEffect(() => {
        setPasscode('');
        setChildLockActive(childLock?.length ? true : false);
        setChildLockUnlocked(false);
        getUnlockAttempts().then(attempts => {
            attempts = pruneUnlockAttempts(attempts);
            setUnlockAttempts(attempts.length);
        });
    }, [SettingsContext])

    useFocusEffect(
        useCallback(() => {
            setPasscode('');
            setChildLockActive(childLock?.length ? true : false);
            setChildLockUnlocked(false);
        }, [childLock])
    )

    const pruneUnlockAttempts = (attempts) => {
        const now = Date.now();
        const oneHourAgo = now - 3600000; // 1 hour in milliseconds
        return attempts.filter(attempt => attempt.timestamp > oneHourAgo);
    }

    const getUnlockAttempts = async () => {
        const attempts = await AsyncStorage.getItem("UnlockAttempts");
        return pruneUnlockAttempts(attempts ? JSON.parse(attempts) : []);
    }

    const registerUnlockAttempts = async () => {
        const attempts = await getUnlockAttempts();
        attempts.push({ timestamp: Date.now(), passcode });
        await AsyncStorage.setItem("UnlockAttempts", JSON.stringify(attempts));
        console.log("Unlock attempts registered:", attempts);
        setUnlockAttempts(attempts.length);
    }

    const resetUnlockAttempts = async () => {
        await AsyncStorage.removeItem("UnlockAttempts");
        setUnlockAttempts(0);
    }

    const unlockChildLock = () => {
        if (childLock === passcode) {
            resetUnlockAttempts();
            setChildLockUnlocked(true);
        }
        else {
            let attemptsLeft = PASSCODE_ATTEMPTS - unlockAttempts - 1; // minus one for the current attempt
            if (attemptsLeft < 0) {
                ToastKatjing(t("LockedPasswordNoAttemptsLeft"));
            }
            else {
                ToastKatjing(t("LockedPasswordErrorMsg", { attempts: attemptsLeft }));
            }
            setPasscode('');
            registerUnlockAttempts();
        }
    }

    const resetLockAndSettings = () => {
        clearSettings();
        AsyncStorage.clear(); // we delete EVERYTHING. What do you mean everything? EV-RY-THING!
        ToastKatjing(t("ChildLockResetSettings"));
        setShowModal(false);
        navigation.navigate('Home');
    }

    const getResetModal = () => {
        return (
            <Modal
                animationType='slide'
                visible={showModal}
                onRequestClose={() => {
                    setShowModal(false)
                }}
                transparent={true}
            >
                <View style={styles.modalContainer}>
                    <Text style={styles.header}>
                        {t('childLockModalHeader')}
                    </Text>
                    <Text style={styles.paragraph}>
                        {t('childLockModalInfo')}
                    </Text>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            label={t('childLockCancelBtn')}
                            styleContainer={[styles.button]}
                            styleLabel={[styles.buttonText]}
                            onPress={() => {
                                setShowModal(false)
                            }}
                        />
                        <CustomButton
                            icon={'delete'}
                            label={t('activeChildLockResetBtn')}
                            styleContainer={[styles.button, styles.buttonDanger]}
                            styleLabel={[styles.buttonText, styles.buttonTextDanger]}
                            onPress={() => {
                                resetLockAndSettings();
                            }}
                        />
                    </View>
                    <Text style={styles.paragraph}>
                        {" "}
                    </Text>
                </View>
            </Modal>
        );
    }
    if (unlockAttempts > PASSCODE_ATTEMPTS) {
        return (
            <View style={{ backgroundColor: 'white', flex: 1 }}>
                <ScrollView style={styles.childLockContainer} keyboardShouldPersistTaps='always'>
                    <Text style={styles.header}>
                        {t('activeChildLockHeader')}
                    </Text>
                    <Text style={styles.paragraph}>
                        {t('LockedPasswordNoAttemptsLeft')}
                    </Text>
                    <Text style={styles.paragraph}>
                        {t('activeChildLockNote')}
                    </Text>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            icon={'close'}
                            label={t('activeChildLockResetBtn')}
                            styleContainer={[styles.button, styles.buttonDanger]}
                            styleLabel={[styles.buttonText, styles.buttonTextDanger]}
                            onPress={() => {
                                setShowModal(true)
                            }}
                        />
                    </View>
                </ScrollView>
                {getResetModal()}
            </View>
        )
    }
    else if (childLockActive && childLockUnlocked) {
        return (
            <View style={styles.container}>
                <View style={styles.alertContainer}>
                    <Text style={{ textAlign: 'center', margin: 2, fontSize: 20, color: 'white' }}>
                        <AntDesign
                            name='warning'
                            size={20}
                            color={'white'}
                        /> {t('activeChildLockWarning')}
                    </Text>
                </View>
                {children}
            </View>

        )
    }
    else if (childLockActive && !childLockUnlocked) {
        return (
            <View style={styles.container}>
                <ScrollView 
                    style={styles.childLockContainer}
                    keyboardShouldPersistTaps='always'
                    contentContainerStyle={{ paddingBottom: 264 }} // Add extra space at the end
                >
                    <Text style={styles.header}>
                        {t('activeChildLockHeader')}
                    </Text>
                    <Text style={styles.paragraph}>
                        {t('activeChildLockInstruction')}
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
                        <CustomButton
                            icon={'unlock'}
                            label={t('activeChildLockUnlockBtn')}
                            styleContainer={styles.button}
                            styleLabel={styles.buttonText}
                            onPress={() => {
                                unlockChildLock();
                            }}
                        />
                        <View style={styles.childLockInputSpacing} />
                    </View>
                    <Text style={styles.text}>
                        {t('activeChildLockNote')}
                    </Text>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            icon={'delete'}
                            label={t('activeChildLockResetBtn')}
                            styleContainer={[styles.button, styles.buttonDanger]}
                            styleLabel={[styles.buttonText, styles.buttonTextDanger]}
                            onPress={() => {
                                setShowModal(true)
                            }}
                        />
                    </View>
                </ScrollView>
                {getResetModal()}
            </View>
        )
    }
    else {
        return (children);
    }
}

const childUnlockStyles = (context) => StyleSheet.create({
    alertContainer: {
        padding: context.smallSpacing,
        backgroundColor: '#333333',
    },
    childLockContainer: {
        maxWidth: 500,
        marginLeft: 'auto',
        marginRight: 'auto',
        textAlign: 'center',
        padding: context.mediumSpacing,
    },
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
    buttonContainer: {
        marginTop: context.mediumSpacing,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
    },
    modalContainer: {
        borderRadius: context.smallSpacing,
        shadowColor: context.textColor,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '60%',
        minWidth: 360,
        margin: 'auto',
        justifyContent: 'center',
        alignItems: 'center',
        padding: context.mediumSpacing,
        backgroundColor: context.backgroundColor,
    },
})