// KatjingSettingsContext.js
import React, { createContext, useState, useEffect, useRef, version } from 'react';
import SettingsService from '../services/SettingsService';
import i18n from "../services/i18n";
import { KATJING_SETTINGS_VERSION } from "../../AppConstants";

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        version: 0, // initialize with unset version
        recipientNumber: "",
        recipientName: "",
        recipientMessage: "",
        paymentMethod: "Swish", // Default payment method
        roundUp: false, // New state for round up setting
        itemList: [], // New state for item list
        language: "sv", // New state for language setting
        childLock: null, // New state for child lock setting
        helloWorld: "Hello World from context provider!", // Example state for testing
    });
    const saveTimeout = useRef(null);
    const settingsRef = useRef(settings); // a reference it kept for live updates

    // On component mount, load settings from storage
    useEffect(() => {
        loadSettingsFromStorage();
    }, []);

    useEffect(() => {
        // Whenever settings change, keep a reference to the current settings
        // This is used mainly for saving settings and making sure it is up-to-date
        settingsRef.current = settings;
    }, [settings]);

    const loadSettingsFromStorage = async () => {
        const loadedSettings = await SettingsService.load();
        if (loadedSettings) {
            // TODO: Validate loaded settings or simply setting them one by one
            setSettings(loadedSettings);
            i18n.changeLanguage(loadedSettings.language);
            console.log("Settings loaded from storage:", loadedSettings);
        }
        else {
            // TODO: migrate old settings if needed
        }
    };

    // setter for recipientNumber making sure it is numeric
    const setRecipientNumber = (number) => {
        if (!/^\d*$/.test(number)) { // Check if the input is numeric
            console.warn("Invalid recipient number. Only numeric values are allowed.");
            return false; // Return false if the number is invalid
        }
        setSettings((settings) => ({ ...settings, recipientNumber: number }));
        return true; // Return true if the number is valid
    };
    // set recipientName making sure it is and neither empty or more than 50 characters
    const setRecipientName = (name) => {
        name = name.trim(); // Trim whitespace
        if (name.length > 50) {
            name = name.substring(0, 50); // Trim to 50 characters
        }
        setSettings((settings) => ({ ...settings, recipientName: name }));
        return true;
    };
    // set recipientMessage making sure it is and neither empty or more than 100 characters
    const setRecipientMessage = (message) => {
        message = message.trim(); // Trim whitespace
        // remove characters except a-z, 0-9, åäö, !?(),.-:; and space
        message = message.replace(/[^a-zA-Z0-9åäöÅÄÖ\!\?\(\)\,\.\\\-\:\;\# ]/g, '');
        if (message.length > 50) {
            message = message.substring(0, 50); // Trim to 50 characters
        }
        console.log("Setting recipient message to:", message);
        setSettings((settings) => ({ ...settings, recipientMessage: message }));
    };
    const setPaymentMethod = (method) => {
        setSettings((settings) => ({ ...settings, paymentMethod: method }));
    };
    // set roundUp setting making sure it is a boolean
    const setRoundUp = (roundUp) => {
        if (typeof roundUp === "boolean") {
            setSettings((settings) => ({ ...settings, roundUp }));
            return true;
        } else {
            console.warn("Invalid roundUp value. Only boolean values are allowed.");
            return false;
        }
    };
    // set itemList making sure it is an array and the objects in the array have id, name, and price properties
    const setItemList = (itemList) => {
        if (Array.isArray(itemList) && itemList.every(item => item.id && item.name && item.price)) {
            setSettings((settings) => ({ ...settings, itemList }));
            return true;
        } else {
            console.warn("Invalid itemList. It must be an array of objects with id, name, and price properties.");
            return false;
        }
    };
    // set language making sure it is a string
    const setLanguage = (language) => {
        console.log("Setting language to:", language);
        if (typeof language === "string") {
            setSettings((settings) => ({ ...settings, language: language }));
            console.log("Language set to:", language);
            return true;
        } else {
            console.warn("Invalid language value. Only string values are allowed.");
            return false;
        }
    };
    // set childLock making sure it is either null or a 6-digit string
    const setChildLock = (childLock) => {
        if (childLock === null) {
            // remove child lock
            setSettings((settings) => ({ ...settings, childLock: null }));
            return true;
        }
        if (typeof childLock === "string" && /^\d{6}$/.test(childLock)) {
            // set child lock to a 6-digit string
            setSettings((settings) => ({ ...settings, childLock }));
            return true;
        } else {
            console.warn("Invalid childLock value. It must be null or a 6-digit string.");
            return false;
        }
    };

    const saveSettings = async (force = false) => {
        // set latest version when saving to storage
        setSettings((settings) => ({ ...settings, version: KATJING_SETTINGS_VERSION }));
        // avoid multiple saves in a short time
        if (saveTimeout.current) {
            clearTimeout(saveTimeout.current);
        }
        saveTimeout.current = setTimeout(async () => {
            try {
                // save using the reference to the current settings
                await SettingsService.save(settingsRef.current, force);
                console.log("Settings saved successfully.");
            } catch (error) {
                console.error("Error saving settings:", error);
            }
        }, 500);
    };

    const loadSettings = async () => {
        try {
            const loadedSettings = await SettingsService.load();
            if (loadedSettings) {
                setSettings(loadedSettings);
                console.log("Settings loaded successfully.");
            } else {
                console.warn("No settings found in storage.");
            }
        } catch (error) {
            console.error("Error loading settings:", error);
        }
    };

    const clearSettings = async () => {
        try {
            await SettingsService.clear();
            setSettings({
                version: KATJING_SETTINGS_VERSION, // Reset to the current version
                recipientNumber: "",
                recipientName: "",
                recipientMessage: "",
                paymentMethod: "Swish",
                roundUp: false,
                itemList: [],
                childLock: false,
            });
        } catch (error) {
            console.error("Error clearing settings:", error);
        }
    };

    return (
        <SettingsContext.Provider value={{
            settings,
            // We do not expose: setSettings, only for internal use
            setSettings,
            recipientNumber: settings.recipientNumber,
            setRecipientNumber,
            recipientName: settings.recipientName,
            setRecipientName,
            recipientMessage: settings.recipientMessage,
            setRecipientMessage,
            paymentMethod: settings.paymentMethod,
            setPaymentMethod,
            roundUp: settings.roundUp,
            setRoundUp,
            itemList: settings.itemList,
            setItemList,
            language: settings.language,
            setLanguage,
            childLock: settings.childLock,
            setChildLock,
            // also expose loadSettings and saveSettings for external use
            loadSettings,
            saveSettings,
            clearSettings,
        }}>
            {children}
        </SettingsContext.Provider>
    );
};

export default SettingsProvider;
