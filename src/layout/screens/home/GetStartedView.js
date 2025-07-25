import {
  Linking,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Entypo } from "@expo/vector-icons";
import { getItems } from "../../../services/handleItems";
import { useFocusEffect } from "@react-navigation/core";
import { useCallback, useState } from "react";

export function GetStartedView(props) {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);

  useFocusEffect(
    useCallback(() => {
        async function fetchItems() {
            const fetchedItems = await getItems();
            console.log("Fetched items:", fetchedItems);
            setItems(fetchedItems);
        }
        fetchItems();
    }, [])
  );


const includeFirstTimeText = () => {
    console.log("Items length:", items.length);
    if (items.length == 0) {
        return (
        <>
            <Text style={styles.textFirstTimeBold}>{t("GetStartedFirstTime")}</Text>
            <TouchableOpacity
                onPress={() => {
                    props.navigation.navigate("Settings");
                }}
                style={styles.getStartedNavButton}
            >
                <Text style={{ color: "white", fontSize: 16 }}>{t("settingsHeader")}</Text>
            </TouchableOpacity>
        </>);
    }
    else {    
        return null;
    } 
}


  return (
    <View style={styles.infoCompanyContainer}>
      {includeFirstTimeText()}
      <Text style={styles.text}>{t("GetStartedText")}</Text>
      <View style={styles.linkView}>
        <TouchableOpacity
          style={styles.linkViewInner} 
          onPress={() => {
            Linking.openURL(t("GetStartedURL"));
          }}
        >
          <View
            style={styles.linkInnerTextView} 
          >
            <Entypo name="export" size={20} color="black" />
            <Text
              style={styles.linkText} 
            >
              {t("GetStartedLinkText")}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  getStartedNavButton: {
    alignSelf: 'flex-start',
    alignSelf: 'center',
    marginTop: 20,
    padding: 10,
    backgroundColor: "#457F24",
    borderRadius: 5
  },
  infoCompanyContainer: {
   flex: 1,
    padding: 40,
    paddingTop: 10,
    margin: 1,
    borderRadius: 15,
  },
  header: {
    fontSize: 24,
    color: "#457F24",
    marginTop: 15,
    fontFamily: "Avenir",
  },
  text: {
    fontSize: 18,
    marginTop: 18,
    fontFamily: "Avenir",
    alignContent: "center",
    textAlign: "center",
  },
  textFirstTimeBold: {
    fontSize: 18,
    marginTop: 18,
    fontFamily: "Avenir",
    alignContent: "center",
    textAlign: "center",
    fontWeight: "bold",
  },
  linkView: {
    alignContent: "center",
    alignItems: "center",
    marginTop: 20,
    paddingTop: 10
  },
  linkViewInner: {
    height: "auto",
    borderColor: "darkgrey",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,

  },
  linkInnerTextView: {
    display: "flex",
    flexDirection: "row",
    marginRight: 10,
  
  },
  linkText: {
    color: "black",
    fontSize: 18,
    textAlign: "center",
    paddingLeft: 10,
  },
});
