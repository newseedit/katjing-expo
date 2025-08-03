import {
    Linking,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
} from "react-native";
import { useTranslation } from "react-i18next";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    useContext
} from "react";
import { SettingsContext } from "../../../context/SettingsContext";

export function UpgradeView(props) {
    const { t } = useTranslation();
    const { settings } = useContext(SettingsContext);

    async function upgradeSettingsV0toV1() {
        // Upgrade logic here
        try{
            let jsonTmp = await AsyncStorage.getItem('Items');
            console.log("Items before upgrade:", jsonTmp);
            const itemListOld = jsonTmp != null ? JSON.parse(jsonTmp) : [];
            jsonTmp = await AsyncStorage.getItem('Swish');
            console.log("Swish before upgrade:", jsonTmp);
            const swishInfoOld = jsonTmp != null ? JSON.parse(jsonTmp) : [];
            console.log("Upgrading settings from v0 to v1");
            console.log("Items:", itemListOld);
            console.log("Swish:", swishInfoOld);
            console.log("Settings before upgrade:", settings);
        } catch (error) {
            console.error("Error upgrading settings:", error);
        }


        // Example: Update settings to new version
        //AsyncStorage.removeItem('Items');
        //AsyncStorage.removeItem('Swish');

    }

    const includeFirstTimeText = () => {
        if (!settings?.version) {
            return (
                <>
                    <Text style={styles.textFirstTimeBold}>{t("upgradeNewVersion")}</Text>
                    <TouchableOpacity
                        onPress={() => {
                            upgradeSettingsV0toV1();
                        }}
                        style={styles.getStartedNavButton}
                    >
                        <Text style={{ color: "white", fontSize: 16 }}>{t("performUpgrade")}</Text>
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
