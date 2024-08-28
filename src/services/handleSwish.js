import AsyncStorage from '@react-native-async-storage/async-storage';
import { ToastKatjing } from './Toast';

export function onPressAddSwish (swishNumber,swishName, message, savedSwish, errorSaved) {
  const storeSwish = async (swishNumber, swishName, message) => { 
    const newStorageSwish = {swishNumber:swishNumber, swishName:swishName, message:message}; 
    //Sparas över om data finns. 
    try {
      const jsonValue = JSON.stringify(newStorageSwish);
      await AsyncStorage.setItem('Swish', jsonValue);
      //Meddelande om att varan lagts till
      ToastKatjing(savedSwish)
    } catch (e) {
      console.log(e);
    }
  }
  storeSwish(swishNumber, swishName, message); 
}

  

export function showSwishSettings () {
  //const storageSwish = await getItem();
  const getSwish = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('Swish');
      return jsonValue !== null ? JSON.parse(jsonValue) : {}; 
    } catch (e) {
      return {}
    }  
  }
  return getSwish();
}