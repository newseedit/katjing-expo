import {
    StyleSheet,
    Text,
    View,
    Pressable,
} from "react-native";
import { useTranslation } from "react-i18next";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    useContext,
    useEffect,
    useState
} from "react";
import { SettingsContext } from "../../../context/SettingsContext";
import { KATJING_SETTINGS_VERSION } from "../../../../AppConstants";

export function UpgradeView({children}) {
    const { t } = useTranslation();
    const {
        setRecipientNumber,
        setRecipientName,
        setRecipientMessage,
        setPaymentMethod,
        setItemList,
        setChildLock,
        settings,
        saveSettings
    } = useContext(SettingsContext);
    const [currentVersion, setCurrentVersion] = useState(settings?.version || 0);

    useEffect(() => {
        // Warning - this will run on every render, so we need to keep it efficient
        checkNeedForUpgrade();
    }, [settings]);

    async function checkNeedForUpgrade() {
        // Make a quick check for settings since that will be fastest
        if (settings?.version === KATJING_SETTINGS_VERSION) {
            setCurrentVersion(KATJING_SETTINGS_VERSION);
            return;
        }
        // Check storage for keys that indicate an upgrade is needed
        try {
            AsyncStorage.getAllKeys().then((keys) => {
                if (keys.includes('Items') || keys.includes('Swish') || keys.includes('childLock')) {
                    setCurrentVersion(0);
                }
                else if (keys.includes('settings')) {
                    setCurrentVersion(settings?.version || 0);
                }
                else{
                    // no saved data, set to current version
                    setCurrentVersion(KATJING_SETTINGS_VERSION);
                }
            });
        } catch (error) {
            console.error("Error checking for upgrade:", error);
            // If there's an error, assume we do not have to upgrade
            setCurrentVersion(KATJING_SETTINGS_VERSION);
        }
    }

    async function upgradeSettingsV0toV1() {
        // Upgrade logic here
        try{
            // debug
            //AsyncStorage.removeItem('settings');
            let jsonTmp = await AsyncStorage.getItem('Items');
            const itemListOld = jsonTmp != null ? JSON.parse(jsonTmp) : [];
            jsonTmp = await AsyncStorage.getItem('Swish');
            const swishInfoOld = jsonTmp != null ? JSON.parse(jsonTmp) : [];
            jsonTmp = await AsyncStorage.getItem('childLock');
            const childLockOld = jsonTmp != null ? JSON.parse(jsonTmp) : {active: 'inactive', password: ''};
            let convertedItemList = itemListOld.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price
            }));
            setRecipientName(swishInfoOld?.swishName || "");
            setRecipientNumber(swishInfoOld?.swishNumber || "");
            setRecipientMessage(swishInfoOld?.message || "");
            setPaymentMethod(swishInfoOld?.selectedOption || "Swish");
            setItemList(convertedItemList);
            // Set child lock settings
            if ((childLockOld?.active === 'active')&& childLockOld?.password?.length === 6) {
                setChildLock(childLockOld.password);
            }
            // Clear old settings
            await AsyncStorage.removeItem('Items');
            await AsyncStorage.removeItem('Swish');
            await AsyncStorage.removeItem('childLock');
        } catch (error) {
            console.error("Error upgrading settings:", error);
        }
    }

    async function upgradeVersion() {
        if (currentVersion === 0 && KATJING_SETTINGS_VERSION === 1) {
            await upgradeSettingsV0toV1();
        }
        // always save settings at the end to make sure the version is updated
        saveSettings();
    }

    function getUpgradeInfo() {
        if (currentVersion === 0 && KATJING_SETTINGS_VERSION === 1) {
            return t("upgradeV0toV1");
        }
    }

    if (currentVersion != KATJING_SETTINGS_VERSION) {
        return (
            <View style={styles.infoCompanyContainer}>
                <Text style={styles.header}>{t("upgradeHeader")}</Text>
                <Text style={styles.text}>{getUpgradeInfo()}</Text>
                <Text style={styles.textFirstTimeBold}>{t("upgradeNewVersion", { fromVersion: settings.version, toVersion: KATJING_SETTINGS_VERSION })}</Text>
                <Pressable
                    onPress={() => {
                        upgradeVersion();
                    }}
                    style={styles.getStartedNavButton}
                >
                    <Text style={{ color: "white", fontSize: 16 }}>{t("performUpgrade")}</Text>
                </Pressable>
            </View>);
    }
    else {
        return children;
    }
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
        maxHeight: 700,
        width: '60%',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '5%',
        textAlign: 'center',
        padding: 30,
        paddingTop: 30,
    },
    header: {
        fontSize: 24,
        color: "#457F24",
        marginTop: 15,
        fontFamily: "Avenir",
        alignSelf: 'center',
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
