// KatjingThemeContext.js
import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isThemeSaved, setIsThemeSaved] = useState(false);
    /* TODO: Add theme settings */
    /*
    mainColor
    mainColorComplementary
    secondaryColor
    secondaryColorComplementary
    backgroundColor
    backgroundColorComplementary
    textColor
    textColorComplementary
    logo (square image)
    */

    return (
        <ThemeContext.Provider value={{
            isThemeSaved, setIsThemeSaved,
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
