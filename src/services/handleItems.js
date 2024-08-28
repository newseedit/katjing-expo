import AsyncStorage from '@react-native-async-storage/async-storage';

export function onPressAddCart(cart) {
  const storeList = async (cart) => {
    const newStorageList = cart;
    //Listan sparas över
    try {
      const jsonValue = JSON.stringify(newStorageList);
      await AsyncStorage.setItem('Items', jsonValue);
    } catch (e) {
      console.log(e);
    }
  };
  storeList(cart);
}

export function showItems() {
  const getItems = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('Items');
      return jsonValue != null ? JSON.parse(jsonValue) : [];
      //Om Items finns så hämtas datan.
    } catch (e) {
      return [];
      //Om Items inte finns returneras en tom lista.
    }
  };
  return getItems();
}

export function deleteAllItems() {
  AsyncStorage.removeItem('Items');
}
