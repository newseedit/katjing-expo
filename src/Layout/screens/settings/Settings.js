import { useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Text, useWindowDimensions} from 'react-native';
import { Header } from '../../../components/Header';
import { ItemsView } from './ItemsView';
import { SettingsView } from './SettingsView';
import { useTranslation } from 'react-i18next';
import { ChildLock } from './childLock';
import { useFocusEffect } from '@react-navigation/native';
import * as WebBrowser from 'expo-web-browser'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AntDesign } from '@expo/vector-icons';

WebBrowser.maybeCompleteAuthSession();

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
      <ScrollView style={styles({ checkDimension: checkDimension }).container} keyboardShouldPersistTaps='always'>
        {/* <Header navigation={props.navigation} showModal={showModal} setShowModal={setShowModal}></Header> */}
        {
          childLockData?.status === 'active' ?
            <View style={styles({ checkDimension: checkDimension }).alertContainer}>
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
        <View style={styles({ checkDimension: checkDimension }).partsContainer}>
          <ItemsView></ItemsView>        
          <SettingsView
            setShowModal ={setShowModal}
            setChildLock={setChildLock}
            childLock={childLock}
            childLockData={childLockData}
            setChildLockData={setChildLockData}
          />
        </View> 
      </ScrollView>
    </>
    );
  }

}

const styles = ({checkDimension}) => StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#ffffff',
  },
  partsContainer: {
    flex:1,
    flexDirection: 'row',
    padding: checkDimension? 20 : 10,
  },
  alertContainer: {
    color: 'black',
    height: 30,
    backgroundColor: '#333',
    flex: 1,
  },
});
