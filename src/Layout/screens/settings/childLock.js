import { StyleSheet, View, ScrollView, Text, SafeAreaView, TextInput, Button, useWindowDimensions, Pressable} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useCallback, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Modal } from 'react-native';
import { ToastKatjing } from '../../../services/Toast';
import { TouchableOpacity } from 'react-native-gesture-handler';

export const ChildLock = (props) => {
    const { t } = useTranslation()
    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [inputErrorMessage, setInputErrorMessage] = useState(null);
    const [unlockAttempts, setUnlockAttempts] = useState(5);
    const [showModal, setShowModal] = useState(false);
    const { setChildLock, childLockData } = props;
    const navigation = useNavigation();
    const [timerMinutes, setTimerMinutes] = useState(1);
    const [timerSeconds, setTimerSeconds] = useState(0);

    const { height, width } = useWindowDimensions();
    const checkDimension = height / width > 0.65;
  
    useEffect(() => {
        if(unlockAttempts === 0) {
            const timerInterval = setInterval(() => {
              if (timerMinutes === 0 && timerSeconds === 0) {
                  // Timer has reached zero, perform the desired action here
                  setUnlockAttempts(5)
                  setInputErrorMessage('')
                  setTimerMinutes(1)
                  clearInterval(timerInterval); // Stop the timer
              } else {
                  if (timerSeconds === 0) {
                    setTimerMinutes((prevMinutes) => prevMinutes - 1);
                    setTimerSeconds(59);
                  } else {
                    setTimerSeconds((prevSeconds) => prevSeconds - 1);
                  }
              }
            }, 1000);
        
            return () => clearInterval(timerInterval); // Cleanup on unmount
        }
    }, [timerMinutes, timerSeconds, unlockAttempts]);

    useFocusEffect(
        useCallback(() => {
            setPassword('');
            setRepeatPassword('');
        }, [])
    )

    const validate = () => {
        let error = false
        if(!password || !repeatPassword) {
            setInputErrorMessage(t("PasswordErrorMsg"))
            error = true
        }
        if(isNaN(password) || isNaN(repeatPassword)) {
            setInputErrorMessage(t("PasswordErrorNum"))
            error = true
        }
        if(password !== repeatPassword) {
            setInputErrorMessage(t("PasswordMatchError"))
            error = true
        }

        return error
    }

    const activateChildLock = () => {
        const valid = validate()
        if(valid) {
            return false
        }
        AsyncStorage.setItem('childLock',JSON.stringify({
            status: 'active',
            password: password
        }))
        return true
    }

    const unlockChildLock = async () => {
        if(!password) {
            setInputErrorMessage(t("PasswordErrorMsg"))
            return
        }
        if(password !== childLockData?.password) {
            setUnlockAttempts(prev => {
                return prev - 1;
            });
            setInputErrorMessage(`${t("LockedPasswordErrorMsgFirst")} ${unlockAttempts - 1} ${t("LockedPasswordErrorMsgSecond")}`)
            return
        }
        setChildLock(false);
    }



    return (
        <View style={{backgroundColor: 'white', flex: 1}}>
            <SafeAreaView>
                <ScrollView style={styles({ checkDimension: checkDimension }).childLockContainer}>
                    <Text style={styles({ checkDimension: checkDimension }).header}>
                        {
                            childLockData?.status === 'active' ? 
                            t('activeChildLockHeader')
                            : childLockData?.status === 'changePassword' ?
                            t('activeChildLockChangePassHeader')
                            :
                            t('childLockHeader')
                        }
                    </Text>
                    <Text style={styles({ checkDimension: checkDimension }).instruction}>
                        {
                            childLockData?.status === 'active' ?
                            t('activeChildLockInstruction')
                            : childLockData?.status === 'changePassword' ?
                            t('activeChildLockChangePassInfo')
                            :
                            t('childLockInstruction')
                        }
                    </Text>
                    <View style={styles({ checkDimension: checkDimension }).textFieldContainer}>
                        <Text style={styles({ checkDimension: checkDimension }).textField}>
                            {
                                childLockData?.status === 'active' ?
                                t('activeChildLockText1')
                                :
                                t('childLockText1')
                            }
                        </Text>
                        <TextInput
                            style={styles({ checkDimension: checkDimension }).textInput}
                            value={password}
                            inputMode='numeric'
                            onChangeText={(value) => {
                                setPassword(value)
                            }}
                            maxLength={6}
                            secureTextEntry={true}
                        />
                        {
                            inputErrorMessage ?
                            <Text style={{color: 'red'}}>{inputErrorMessage}</Text>
                              :
                            null
                        }
                        {
                            childLockData?.status !== 'active' ? 
                            (
                                <>
                                    <Text style={styles({ checkDimension: checkDimension }).textField}>
                                        {
                                            t('childLockText2')
                                        }
                                    </Text>
                                    <TextInput
                                        style={styles({ checkDimension: checkDimension }).textInput}
                                        value={repeatPassword}
                                        inputMode='numeric'
                                        onChangeText={(value) => {
                                            setRepeatPassword(value)
                                        }}
                                        maxLength={6}
                                        textContentType={'password'}
                                        secureTextEntry={true}
                                    />
                                    {
                                        inputErrorMessage ?
                                        <Text style={{color: 'red'}}>{inputErrorMessage}</Text>
                                          :
                                        null
                                    }
                                </>
                            )
                            : null
                        }
                    </View>
                    {
                        childLockData?.status === 'active' ? (
                            // Display timer when unlockAttempts is 0
                            unlockAttempts === 0 ? (
                              <Text style={styles({ checkDimension: checkDimension }).timer}>
                                {`${t("TryAgainIn")} ${timerMinutes}:${timerSeconds < 10 ? '0' : ''}${timerSeconds}`}
                              </Text>
                            ) : (
                            // Show "Unlock" button when unlockAttempts > 0
                            <TouchableOpacity 
                                style={{...styles({ checkDimension: checkDimension }).lockBtn, alignSelf: 'flex-end', width: 'auto', alignContent: 'flex-end', marginBottom: 20}}
                                onPress={() => {
                                    unlockChildLock();
                                }}
                            >
                              <Text style={styles({ checkDimension: checkDimension }).lockBtnText}>
                                  {t('activeChildLockUnlockBtn')}
                              </Text>
                            </TouchableOpacity>
                            )
                        )
                        :
                        null
                    }
                    {
                        childLockData?.status === 'active' ? 
                        <Text style={styles({ checkDimension: checkDimension }).header}>{t('activeChildLockForgotPass')}</Text>
                        :
                        null
                    }
                    <Text style={styles({ checkDimension: checkDimension }).instruction}>
                        {
                            childLockData?.status === 'active' ?
                            t('activeChildLockNote')
                            :
                            t('childLockNote')
                        }
                    </Text>
                    <View style={childLockData?.status === 'active' ? styles.activeLockButtonContainer : styles.buttonContainer }>
                        {
                            childLockData?.status === 'active' ? 
                            <TouchableOpacity 
                                style={{...styles({ checkDimension: checkDimension }).lockBtn, alignSelf: 'flex-end', width: 'auto', alignContent: 'flex-end', marginBottom: 20}}
                                onPress={() => {
                                    setShowModal(true)
                                }}
                            >
                                <Text style={{...styles({ checkDimension: checkDimension }).lockBtnText, color: '#D60000'}}>
                                    {t('activeChildLockResetBtn')}
                                </Text>
                            </TouchableOpacity>
                            :
                            <>
                            <TouchableOpacity 
                                style={styles({ checkDimension: checkDimension }).lockBtn}
                                onPress={() => {
                                    if(childLockData?.status === 'changePassword') {
                                        navigation.navigate(t('navigationPayment'))
                                    } else {
                                        setChildLock(false)
                                    }
                                }}
                            >
                                <Text style={{...styles({ checkDimension: checkDimension }).lockBtnText, color: '#D60000'}}>
                                    {t('childLockCancelBtn')}
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={{...styles({ checkDimension: checkDimension }).lockBtn, marginTop: 15 }}
                                onPress={() => {
                                    const activated = activateChildLock();
                                    if(activated) {
                                        navigation.navigate(t('navigationPayment'));
                                        if(childLockData?.status === 'changePassword') {
                                            ToastKatjing (t("PasswordChanged"))
                                        } else {
                                            ToastKatjing (t("ChildLockActivated"))
                                        }
                                    }
                                }}
                            >
                                <Text style={styles({ checkDimension: checkDimension }).lockBtnText}>
                                    {childLockData?.status === 'changePassword' ? t('activeChildLockChangePassConfirmBtn') : t('childLockConfirmBtn')}
                                </Text>
                            </TouchableOpacity>
                            </>
                        }
                    </View>
                </ScrollView>
                <Modal
                    animationType='slide'
                    visible={showModal}
                    onRequestClose={() => {
                        setShowModal(false)
                    }}
                    transparent={true}
                    
                >
                    <View style={styles({ checkDimension: checkDimension }).modalContainer}>
                        <SafeAreaView>
                            <Text style={styles({ checkDimension: checkDimension }).header}>
                                {t('childLockModalHeader')}
                            </Text>
                            <Text style={styles({ checkDimension: checkDimension }).instruction}>
                                {t('childLockModalInfo')}
                            </Text>
                            <View style={styles({ checkDimension: checkDimension }).modalButtonContainer}>
                                <Pressable
                                style={styles({ checkDimension: checkDimension }).lockBtnReset}
                                    onPress={() => {
                                        setShowModal(false)
                                    }}
                                >
                                    <Text style={{...styles({ checkDimension: checkDimension }).lockBtnText, color: '#D60000',}}>
                                        {t('childLockCancelBtn')}
                                    </Text>
                                </Pressable>
                                <Pressable
                                style={styles({ checkDimension: checkDimension }).lockBtnReset}
                                    onPress={() => {
                                        AsyncStorage.removeItem('Items');
                                        AsyncStorage.removeItem('Swish');
                                        AsyncStorage.removeItem('childLock');
                                        setShowModal(false);
                                        setChildLock(false);
                                        ToastKatjing(t("ResetSettings"));
                                        props.setChildLockData({
                                            status: 'inactive',
                                            password: ''
                                        })
                                    }}
                                >
                                    <Text style={styles({ checkDimension: checkDimension }).lockBtnText}>
                                        {t('activeChildLockResetBtn')}
                                    </Text>
                                </Pressable>
                            </View>
                        </SafeAreaView>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    )
}

const styles = ({checkDimension}) => StyleSheet.create({
    text: {
        fontSize: 18,
        marginTop: 20,
        marginBottom: 10,
        fontFamily: "Avenir"
    },
    textField: {
        fontSize: checkDimension? 18 : 16,
        marginTop: checkDimension? 20 : 10,
        marginBottom: checkDimension? 10 : 5,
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
        marginBottom:20,
        fontFamily: "Avenir",
        fontSize: checkDimension? 18 : 16,
        paddingLeft: 15,
    },
    header: {
        fontSize: checkDimension? 30 : 25,
        marginTop:checkDimension? 15 : 15,
        alignSelf: 'center',
        fontFamily: "Avenir"
    },
    childLockContainer: {
        maxHeight: 700,
        width: '60%',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: checkDimension? '5%' : '0%',
        textAlign: 'center',
        padding: 30,
        paddingTop: checkDimension? 30 : 0,
    },
    instruction: {
        fontSize: checkDimension? 18 : 15,
        marginTop: checkDimension? 20  : 10,
        marginBottom: checkDimension? 30 : 5,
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
        width:'100%',
        height:40,
        marginTop: checkDimension? 0 : 5,
        borderColor:'darkgrey',
        borderWidth:1,
        borderRadius: 10,
        marginLeft: 20,
    },
    lockBtnReset: {
        width: checkDimension? '100%': '60%',
        height:40,
        marginTop: checkDimension? 0 : 5,
        borderColor:'darkgrey',
        borderWidth:1,
        borderRadius: 10,
        marginRight: 20,
    },

    lockBtnText: {
      color: '#457F24',
      fontSize: checkDimension? 18 : 15,
      fontWeight: 'bold',
      padding: 8,
      paddingLeft: 10,
      paddingRight: 10,
      textAlign: 'center',
      fontFamily: "Avenir"
    }
})