import { useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Text, useWindowDimensions} from 'react-native';
import { Header } from '../../../components/Header';
import { ItemsView } from './ItemsView';
import { SettingsView } from './SettingsView';
import { useTranslation } from 'react-i18next';
import { ChildLock } from './childLock';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AntDesign } from '@expo/vector-icons';
import { ToastKatjing } from "../../../services/Toast";

export function Settings(props) {
  const { height, width } = useWindowDimensions();
  const checkDimension = height / width > 0.65;
  const { t } = useTranslation() 

  const [childLock, setChildLock] = useState(false);
  const [childLockData, setChildLockData] = useState(null)

  const [showModal, setShowModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      checkChildLock()
    }, [])
  )

  const checkChildLock = async () => {
    const lockData = JSON.parse(await AsyncStorage.getItem('childLock'));
    setChildLockData(lockData);
    if(lockData?.status === 'active') {
      setChildLock(true)
    } else {
      setChildLock(false)
    }
  }
  
  const disableChildLock = async () => {
    await AsyncStorage.removeItem('childLock');
    setChildLock(false);
    setChildLockData(null);
    ToastKatjing(t("ChildLockDeactivated"));
  }
  
  if(childLock) {
    return (
      <ChildLock
        childLockData={childLockData}
        setChildLock={setChildLock}
        setChildLockData={setChildLockData}
      />
    )
  } else {
    return (
      <>
      <ScrollView style={styles.settingsContainer} keyboardShouldPersistTaps='always'>
        {/* <Header navigation={props.navigation} showModal={showModal} setShowModal={setShowModal}></Header> */}
        {
          childLockData?.status === 'active' ?
            <View style={styles.alertContainer}>
              <Text style={{textAlign: 'center', margin:2, fontSize: checkDimension? 20 : 15 ,color:'white'}}>
                <AntDesign
                  name='warning'
                  size={checkDimension? 20 : 15}
                  color={'white'}
                /> {t('activeChildLockWarning')}
              </Text>
            </View>
            :
            null

        }
        <View style={styles.partsContainer}>
          <View style={{flex:1}}>
            <ItemsView></ItemsView>        
          </View>
          <View style={{flex:1}}>
            <SettingsView
              setShowModal ={setShowModal}
              setChildLock={setChildLock}
              childLock={childLock}
              childLockData={childLockData}
              setChildLockData={setChildLockData}
              disableChildLock={disableChildLock}
            />
          </View>
        </View> 
      </ScrollView>
    </>
    );
  }

}

const styles = StyleSheet.create({
  settingsContainer: {
    display: 'flex',
    flex:1,
  },
  partsContainer: {
    display: 'flex',
    flex:1,
    flexDirection: 'row',
    padding: 20,
  },
  alertContainer: {
    color: 'black',
    height: 30,
    backgroundColor: '#333',
    flex: 1,
  },
});
