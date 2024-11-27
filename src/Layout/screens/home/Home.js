import { StyleSheet, View, TouchableOpacity, Text, TouchableHighlight, Button, Platform } from "react-native";
import { AppInfoView } from "./AppInfoView";
import { CompanyInfoView } from "./CompanyInfoView";
import { Pressable, ScrollView } from "react-native-gesture-handler";
import { useTranslation } from "react-i18next";
import { AntDesign } from '@expo/vector-icons';
import { P, Pre } from "@expo/html-elements";
import React, { useRef, useEffect } from "react";

export function Home(props) {
  const { t } = useTranslation();
  const scrollViewRef = useRef(null);

  useEffect(() => {
    scrollViewRef.current?.scrollTo({ x: 0, y: 0, animated: true });
  }, []);

  return (
    
    <View style={styles.container}>
     <ScrollView
      ref={scrollViewRef}
       keyboardShouldPersistTaps="always"
       style={{ flex: 1 }}
       contentContainerStyle={{ flexGrow: 1 }}
        >
      {Platform.OS === "android" && (
        <View style={styles.partsContainer}>
        <TouchableOpacity
            style={styles.closeHomeViewIcon}
            onPressIn={() => {
              props.setShowModal(false);
            }}
          >
            <AntDesign
              name="close" 
              size={24} 
              color="#457F24" 

            />
          </TouchableOpacity>
          <AppInfoView></AppInfoView>
          <CompanyInfoView></CompanyInfoView>
          <TouchableOpacity
            style={styles.closeHomeBtnView} 
            onPress={() => {
              props.setShowModal(false);
            }}
          >
            <Text
              style={styles.closeHomeBtnText}
            >
              {t("closeHomebtn")}
            </Text>
          </TouchableOpacity>
        </View>
      )}
      {Platform.OS === "ios" && (
        <View style={styles.partsContainer}>
          <Pressable
            style={styles.closeHomeViewIcon}
            onPress={() => {
              props.setShowModal(false);
            }}
          >
            <AntDesign
              name="close" 
              size={24} 
              color="#457F24" 
            />
          </Pressable>
          <View>
          <AppInfoView></AppInfoView>
          <CompanyInfoView></CompanyInfoView>
          </View>
          <Pressable
            style={styles.closeHomeBtnView}
            onPress={() => {
              props.setShowModal(false);
            }}
          >
            <Text
              style={styles.closeHomeBtnText}
            >
              {t("closeHomebtn")}
            </Text>
          </Pressable>
        </View>
      )}
        </ScrollView>
</View>


    
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    backgroundColor: "white",
    position: "relative",
  },
  partsContainer: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "white",
    padding: 20,
    marginBottom: 100,
  },
  closeHomeViewIcon: {
    alignSelf: "flex-center",
    width: 75,
    height: 75,
    display:"flex",
    position:"absolute",
    top: 60,
    right: 5,
    backgroundColor: 'transparent',
    zIndex: 10,
  }, 
    closeHomeBtnView: {
    alignSelf: "center",
    width: 110,
    borderColor: "darkgrey",
    marginTop: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderRadius: 10,
    padding: 8,
  },
  closeHomeBtnText: {
    textAlign: "center",
    color: "#457F24",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Avenir",
  }
});
