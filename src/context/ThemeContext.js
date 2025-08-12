// KatjingThemeContext.js
import React, {
    createContext,
    useState,
    useEffect,
} from 'react';
import { Dimensions } from 'react-native';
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
        textColorInverted: THEME_CONSTANTS.textColorInverted,
        logo: THEME_CONSTANTS.logo, // This should be a square image
        fontFamily: THEME_CONSTANTS.fontFamily,
        fontSize: THEME_CONSTANTS.fontSize,
        headerFontFamily: THEME_CONSTANTS.headerFontFamily,
        headerFontSize: THEME_CONSTANTS.headerFontSize,
        fontFintprintFamily: THEME_CONSTANTS.fontFineprintFamily,
        fontFineprintSize: THEME_CONSTANTS.fontFineprintSize,
        smallSpacing: THEME_CONSTANTS.smallSpacing,
        mediumSpacing: THEME_CONSTANTS.mediumSpacing,
        largeSpacing: THEME_CONSTANTS.largeSpacing,
        dangerColor: THEME_CONSTANTS.dangerColor,
        dangerColorComplementary: THEME_CONSTANTS.dangerColorComplementary,
        infoColor: THEME_CONSTANTS.infoColor,
        infoColorComplementary: THEME_CONSTANTS.infoColorComplementary,
        fontFineprintSize: THEME_CONSTANTS.fontFineprintSize,
        fontFineprintFamily: THEME_CONSTANTS.fontFineprintFamily,
        layoutDirection: 'column', // Default to column, can be changed based on device orientation
        landscape: false, // Default to true, will be updated based on device orientation
    });

    return (
        <ThemeContext.Provider value={{
            themeSettings, setThemeSettings
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
