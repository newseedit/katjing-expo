import { useState, useEffect } from "react";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const useGoogleLogin = () => {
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

    const [request, response, promptAsync] = Google.useAuthRequest({
        webClientId: webClientId,
        iosClientId: iosClientId,
        androidClientId: androidClientId,
        scopes: ["https://www.googleapis.com/auth/drive.file"],
        redirectUri: redirectUri,
    });

    useEffect(() => {
        // this happens in a callback from the async login
        if (response !== null) {
            loginAsync();
        }
    }, [response]);

    const loginAsync = async () => {
        try {
            if (response?.type === "success") {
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

    const logout = async () => {
        setAccessToken(null);
        setRefreshToken(null);
    };
    // if the user is logged in on same device and again tries to login, the promptAsync will not show the login screen direct to the success screen



    const login = async () => {
        try {
            const result = await promptAsync();
            if (result.type === "success") {
                loginAsync();
            }
        } catch (error) {
            console.log(error);
        }
    }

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

export default useGoogleLogin;