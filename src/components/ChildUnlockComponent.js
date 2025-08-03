import {
    StyleSheet,
    View,
    ScrollView,
    Modal,
    Text,
    TextInput,
    Pressable,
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

    const PASSCODE_ATTEMPTS = 500;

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
            console.log("Attempts on focus:", unlockAttempts);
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
            ToastKatjing(t("ChildLockUnlocked"));
        }
        else {
            let attemptsLeft = PASSCODE_ATTEMPTS - unlockAttempts - 1; // minus one for the current attempt
            if (attemptsLeft <= 0) {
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
        AsyncStorage.clear(); // we delete EVERYTHING. What do you mean everything? EV-RY-THING!
        ToastKatjing(t("ChildLockReset"));
        navigation.navigate('Payment');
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
                    <Text style={styles.instruction}>
                        {t('childLockModalInfo')}
                    </Text>
                    <View style={styles.modalButtonContainer}>
                        <Pressable
                            style={styles.lockBtnReset}
                            onPress={() => {
                                setShowModal(false)
                            }}
                        >
                            <Text style={{ ...styles.lockBtnText, color: '#D60000', }}>
                                {t('childLockCancelBtn')}
                            </Text>
                        </Pressable>
                        <Pressable
                            style={styles.lockBtnReset}
                            onPress={() => {
                                resetLockAndSettings();
                                setShowModal(false);
                            }}
                        >
                            <Text style={styles.lockBtnText}>
                                {t('activeChildLockResetBtn')}
                            </Text>
                        </Pressable>
                    </View>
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
                    <Text style={styles.instruction}>
                        {t('LockedPasswordNoAttemptsLeft')}
                    </Text>
                    <Text style={styles.instruction}>
                        {t('activeChildLockNote')}
                    </Text>
                    <View style={styles.buttonContainer}>
                        <Pressable
                            style={{ ...styles.lockBtn, borderColor: '#D60000' }}
                            onPress={() => {
                                setShowModal(true)
                            }}
                        >
                            <Text style={{ ...styles.lockBtnText, color: '#D60000' }}>
                                {t('activeChildLockResetBtn')}
                            </Text>
                        </Pressable>
                    </View>
                </ScrollView>
                {getResetModal()}
            </View>
        )
    }
    else if (childLockActive && childLockUnlocked) {
        return (
            <View style={{ backgroundColor: 'white', flex: 1 }}>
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
            <View style={{ backgroundColor: 'white', flex: 1 }}>
                <ScrollView style={styles.childLockContainer} keyboardShouldPersistTaps='always'>
                    <Text style={styles.header}>
                        {t('activeChildLockHeader')}
                    </Text>
                    <Text style={styles.instruction}>
                        {t('activeChildLockInstruction')}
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
                        <Pressable
                            style={{ ...styles.lockBtn }}
                            onPress={() => {
                                unlockChildLock();
                            }}
                        >
                            <Text style={styles.lockBtnText}>
                                {t('activeChildLockUnlockBtn')}
                            </Text>
                        </Pressable>
                    </View>
                    <Text style={styles.instruction}>
                        {t('activeChildLockNote')}
                    </Text>
                    <View style={styles.buttonContainer}>
                        <Pressable
                            style={{ ...styles.lockBtn, borderColor: '#D60000' }}
                            onPress={() => {
                                setShowModal(true)
                            }}
                        >
                            <Text style={{ ...styles.lockBtnText, color: '#D60000' }}>
                                {t('activeChildLockResetBtn')}
                            </Text>
                        </Pressable>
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

const styles = StyleSheet.create({
    alertContainer: {
        color: 'black',
        height: 30,
        backgroundColor: '#333',
    },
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
        borderColor: '#457F24',
        borderWidth: 1,
        borderRadius: 10,
    },
    lockBtnReset: {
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