// KatjingThemeContext.js
import React, { createContext, useState, useEffect } from 'react';
import ThemeService from '../services/ThemeService';
import { THEME_CONSTANTS } from '../../AppConstants';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [ themeSettings, setThemeSettings ] = useState({
        mainColor: THEME_CONSTANTS.mainColor,
        mainColorComplementary: THEME_CONSTANTS.mainColorComplementary,
        secondaryColor: THEME_CONSTANTS.secondaryColor,
        secondaryColorComplementary: THEME_CONSTANTS.secondaryColorComplementary,
        backgroundColor: THEME_CONSTANTS.backgroundColor,
        backgroundColorComplementary: THEME_CONSTANTS.backgroundColorComplementary,
        textColor: THEME_CONSTANTS.textColor,
        textColorComplementary: THEME_CONSTANTS.textColorComplementary,
        logo: THEME_CONSTANTS.logo, // This should be a square image
        fontFamily: THEME_CONSTANTS.fontFamily,
        fontSize: THEME_CONSTANTS.fontSize,
        headerFontFamily: THEME_CONSTANTS.headerFontFamily,
        headerFontSize: THEME_CONSTANTS.headerFontSize,
        smallSpacing: THEME_CONSTANTS.smallSpacing,
        mediumSpacing: THEME_CONSTANTS.mediumSpacing,
        largeSpacing: THEME_CONSTANTS.largeSpacing,
        landscape: false, // Default to true, will be updated based on device orientation
    });

    useEffect(() => {
        // Check if the device is in landscape mode on initial load
        ThemeService.isLandscape().then(isLandscape => {
            setThemeSettings(prevSettings => ({
                ...prevSettings,
                landscape: isLandscape
            }));
        }).catch(error => {
            console.error("Error checking landscape mode:", error);
        });
    }, []);

    return (
        <ThemeContext.Provider value={{
            themeSettings, setThemeSettings
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
