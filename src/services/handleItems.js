import AsyncStorage from '@react-native-async-storage/async-storage';

const setItems = async (items) => {
  const newList = items;
  //Listan sparas över
  try {
    const jsonValue = JSON.stringify(newList);
    await AsyncStorage.setItem('Items', jsonValue);
  } catch (e) {
    console.log(e);
  }
};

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

const deleteAllItems = async () =>{
  AsyncStorage.removeItem('Items');
}

export { setItems, getItems, deleteAllItems };
