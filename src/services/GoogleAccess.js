import { useState, useEffect } from "react";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { ToastKatjing } from "./ToastKatjing";
import { useTranslation } from "react-i18next";
import * as WebBrowser from "expo-web-browser";

// TODO: moved this here because this is where login occurs, dont know if it is really needed
WebBrowser.maybeCompleteAuthSession();

const GoogleAccess = () => {
    const { t } = useTranslation();
    const [accessToken, setAccessToken] = useState(null);
    const [refreshToken, setRefreshToken] = useState(null);
    const webClientId =
        "503987732124-2g4gm2ou3klb9qmvtimfhv3c45h54v5b.apps.googleusercontent.com";
    //"459133340580-4ofdto0tt267465krdgregk7kqhiuo80.apps.googleusercontent.com";
    const iosClientId =
        "503987732124-2g4gm2ou3klb9qmvtimfhv3c45h54v5b.apps.googleusercontent.com";
    const androidClientId =
        "503987732124-hatvig36vbj0gfsbue68ca3r8h2rde3b.apps.googleusercontent.com";
    //"459133340580-hc1686nj3crvedjrh5hn77bs747dv30o.apps.googleusercontent.com";

    let redirectUri = "katjing.newseed.se://";
    if (Platform.OS === "android") {
        redirectUri = "se.newseed.katjing:/oauthredirect";
    }
    // redirectUri = "se.newseed.katjing:/oauthredirect";
    console.log("Redirect URI:", redirectUri);
    const [request, response, promptAsync] = Google.useAuthRequest({
        webClientId: webClientId,
        iosClientId: iosClientId,
        androidClientId: androidClientId,
        scopes: ["https://www.googleapis.com/auth/drive.file"],
        redirectUri: redirectUri,
        extraParams: {
            access_type: "offline",
            prompt: "consent",
          },
    });

    useEffect(() => {
        const checkStoredAuth = async () => {
            try {
                const storedData = await AsyncStorage.getItem("SheetData");
                if (storedData) {
                    const parsedData = JSON.parse(storedData);
                    if (parsedData.accessToken) {

                        const grantedAccess = await checkGrantedScopes(parsedData.accessToken);
                        if (grantedAccess===false) {
                            // only if confirmed access is false, we logout
                            ToastKatjing(t('googleSheetNoAccess'));
                            logout();
                            return;
                        }

                        setAccessToken(parsedData.accessToken);
                        setRefreshToken(parsedData.refreshToken);
                        
                        // Optionally refresh the access token if it's expired
                        const newAccessToken = await refreshAccessToken(parsedData.refreshToken);
                        if (newAccessToken) {
                            setAccessToken(newAccessToken);
                            parsedData.accessToken = newAccessToken;
                            await AsyncStorage.setItem("SheetData", JSON.stringify(parsedData));
                        }
                    }
                }
            } catch (error) {
                console.log("Error retrieving stored authentication data:", error);
            }
        };
    
        checkStoredAuth();
    }, []);

    useEffect(() => {
        // this happens in a callback from the async login
        if (response !== null) {
            loginAsync();
        }
    }, [response]);

    const loginAsync = async () => {
        try {
            if (response?.type === "success") {
                const grantedAccess = await checkGrantedScopes(response.authentication.accessToken);
                if (grantedAccess===false) {
                    ToastKatjing(t('googleSheetNoAccess'));
                    return;
                }
                // Store the access token and refresh token in AsyncStorage
                const sheetData = {
                    accessToken: response.authentication.accessToken,
                    refreshToken: response.authentication.refreshToken,
                    sheetId: null,
                    lastSynced: null,
                };
                await AsyncStorage.setItem("SheetData", JSON.stringify(sheetData));
                setAccessToken(sheetData.accessToken);
                setRefreshToken(sheetData.refreshToken);
            }
        } catch (error) {
            console.log(error);
        }
    };

    // Returns scope check:
    // true: scope is granted
    // false: scope is not granted
    // null: network error or other issue
    const checkGrantedScopes = async (accessToken) => {
        try {
            const response = await fetch(
                "https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=" + accessToken
            );
            // return null if the response was due to network failure or other issues
            if (!response.ok) {
                return null;
            }
            // check if the scope is included in the response
            const data = await response.json();
            if (data.scope && data.scope.includes("https://www.googleapis.com/auth/drive.file")) {
                return true;
            } else {
                return false;
            }
        } catch (error) {
            // we failed to check the granted scopes, return null
            return null;
        }
    };

    const logout = async () => {
        // revoke the access token
        try {
            await AuthSession.revokeAsync(
                {
                    token: accessToken,
                },
                {
                    clientId: Platform.OS === "ios" ? iosClientId : androidClientId,
                    revocationEndpoint: "https://oauth2.googleapis.com/revoke",
                }
            );
        }
        catch (error) {
            console.log("Error revoking access token:", error);
        }
        // clear stored data regardless of success
        await AsyncStorage.removeItem("SheetData");
        setAccessToken(null);
        setRefreshToken(null);
};
    
    const login = () => promptAsync();

    const refreshAccessToken = async () => {
        try {
            const response = await AuthSession.refreshAsync(
                {
                    clientId: Platform.OS === "ios" ? iosClientId : androidClientId,
                    refreshToken: refreshToken,
                },
                {
                    tokenEndpoint: "https://oauth2.googleapis.com/token",
                }
            );
            return response.accessToken;
        } catch (error) {
            console.log(error);
        }
    };


    return {
        login,
        logout,
        accessToken,
        refreshToken,
        refreshAccessToken,
    };
};

export default GoogleAccess;