import AsyncStorage from '@react-native-async-storage/async-storage';
import { ToastKatjing } from './ToastKatjing';

export function onPressAddPayment (selectedOption,recipientNumber,recipientName, message, savedSwish, errorSaved) { 
  const storeSwish = async (selectedOption, recipientNumber, recipientName, message) => { 
    const newStorageSwish = {selectedOption:selectedOption, recipientNumber:recipientNumber, recipientName:recipientName, message:message}; 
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
  storeSwish(selectedOption, recipientNumber, recipientName, message); 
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

export function onPressDeleteSwish (errorSaved) {
  const deleteSwish = async () => {
    try {
      await AsyncStorage.removeItem('Swish');
      ToastKatjing(errorSaved)
    } catch (e) {
      console.log(e);
    }
  }
  return deleteSwish();
}